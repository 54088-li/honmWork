/* ==========================================================
   3D 诗人星图
   思路：把 10 位诗人均匀分布在一个球面上，球体整体旋转，
   每个节点反向旋转（始终正对屏幕），同时根据深度调整大小与透明度。
   ========================================================== */
(function () {
    var stage = document.getElementById("stage");
    var sphere = document.getElementById("sphere");
    var modal = document.getElementById("poetModal");
    if (!stage || !sphere || !POETS) {
        return;
    }

    var RADIUS = 230;          // 球半径
    var zoom = 1;              // 缩放倍数
    var rotX = -12;            // 上下旋转角度
    var rotY = 0;              // 左右旋转角度
    var dragging = false;
    var dragMoved = false;
    var lastX = 0;
    var lastY = 0;
    var nodes = [];
    var rafId = null;            // 当前动画帧句柄
    var visible = true;          // 星图是否在视口内
    var modalOpen = false;       // 弹窗打开时暂停渲染
    var lastFocus = null;        // 弹窗关闭后恢复焦点
    var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    /* ---------- 1. 球面均匀分布（斐波那契球） ---------- */
    function fibonacciSphere(n) {
        var points = [];
        var offset = 2 / n;
        var increment = Math.PI * (3 - Math.sqrt(5));
        for (var i = 0; i < n; i++) {
            var y = i * offset - 1 + offset / 2;
            var r = Math.sqrt(Math.max(0, 1 - y * y));
            var phi = i * increment;
            points.push({
                x: Math.cos(phi) * r,
                y: y,
                z: Math.sin(phi) * r
            });
        }
        return points;
    }

    /* ---------- 2. 绘制经纬线 ---------- */
    function drawRings() {
        for (var i = 0; i < 6; i++) {
            var ring = document.createElement("div");
            ring.className = "ring";
            ring.style.width = RADIUS * 2 + "px";
            ring.style.height = RADIUS * 2 + "px";
            ring.style.marginLeft = -RADIUS + "px";
            ring.style.marginTop = -RADIUS + "px";
            ring.style.transform = "rotateY(" + (i * 30) + "deg)";
            sphere.appendChild(ring);
        }
        // 赤道
        var equator = document.createElement("div");
        equator.className = "ring";
        equator.style.width = RADIUS * 2 + "px";
        equator.style.height = RADIUS * 2 + "px";
        equator.style.marginLeft = -RADIUS + "px";
        equator.style.marginTop = -RADIUS + "px";
        equator.style.transform = "rotateX(90deg)";
        sphere.appendChild(equator);
    }

    /* ---------- 3. 生成诗人节点 ---------- */
    function buildNodes() {
        var points = fibonacciSphere(POETS.length);
        POETS.forEach(function (poet, index) {
            var p = points[index];

            var node = document.createElement("div");
            node.className = "node";
            node.tabIndex = 0;
            node.setAttribute("role", "button");
            node.setAttribute("aria-label", "查看" + poet.name + "简介");
            node.innerHTML =
                '<div class="dot"><img src="' + poet.portrait + '" alt="' + poet.name + '"></div>' +
                '<span class="name">' + poet.name + '</span>';

            node._point = p;

            node.addEventListener("click", function () {
                if (dragMoved) {
                    return;
                }
                openModal(poet);
            });

            node.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(poet);
                }
            });

            sphere.appendChild(node);
            nodes.push(node);
        });
    }

    /* ---------- 4. 每帧更新位置 ---------- */
    function render() {
        rafId = null;
        if (!visible) {
            return;
        }
        var rx = rotX * Math.PI / 180;
        var ry = rotY * Math.PI / 180;

        // 球体整体旋转
        sphere.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";

        for (var i = 0; i < nodes.length; i++) {
            var node = nodes[i];
            var p = node._point;

            // 计算该点在旋转后的深度（z 越大越靠近屏幕）
            var x1 = p.x * Math.cos(ry) + p.z * Math.sin(ry);
            var z1 = -p.x * Math.sin(ry) + p.z * Math.cos(ry);
            var z2 = p.y * Math.sin(rx) + z1 * Math.cos(rx);
            var depth = (z2 + 1) / 2;          // 0（最远）~ 1（最近）

            var scale = 0.72 + depth * 0.5;
            var opacity = 0.3 + depth * 0.7;

            // 反向旋转，让头像与名字始终正对屏幕
            node.style.transform =
                "translate3d(" + p.x * RADIUS * zoom + "px," +
                p.y * RADIUS * zoom + "px," +
                p.z * RADIUS * zoom + "px) " +
                "rotateY(" + (-rotY) + "deg) rotateX(" + (-rotX) + "deg) " +
                "scale(" + scale.toFixed(3) + ")";
            node.style.opacity = opacity.toFixed(3);
            node.style.zIndex = Math.round(depth * 100);
        }

        // 未拖拽、未弹窗且未开启“减少动态效果”时缓慢自转
        if (!dragging && !modalOpen && !reduceMotion) {
            rotY += 0.12;
        }

        // 弹窗打开时暂停循环，关闭弹窗后由 startRender 重新启动
        if (!modalOpen) {
            rafId = requestAnimationFrame(render);
        }
    }

    function startRender() {
        if (rafId === null && visible && !modalOpen) {
            rafId = requestAnimationFrame(render);
        }
    }

    /* ---------- 5. 拖拽旋转 ---------- */
    stage.addEventListener("pointerdown", function (e) {
        // 点击缩放 / 复位按钮时不触发拖拽
        if (e.target.closest && e.target.closest(".ball-controls")) {
            return;
        }
        dragging = true;
        dragMoved = false;
        lastX = e.clientX;
        lastY = e.clientY;
        stage.classList.add("dragging");
    });

    // 在 window 上监听，避免鼠标移出舞台后拖拽中断
    window.addEventListener("pointermove", function (e) {
        if (!dragging) {
            return;
        }
        var dx = e.clientX - lastX;
        var dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;

        if (Math.abs(dx) + Math.abs(dy) > 2) {
            dragMoved = true;
        }

        rotY += dx * 0.35;
        rotX -= dy * 0.35;
        // 限制上下翻转角度
        rotX = Math.max(-80, Math.min(80, rotX));
    });

    function endDrag() {
        dragging = false;
        stage.classList.remove("dragging");
        // 稍后重置，避免拖拽结束时误触节点
        setTimeout(function () {
            dragMoved = false;
        }, 80);
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    /* ---------- 6. 滚轮缩放 ---------- */
    stage.addEventListener("wheel", function (e) {
        e.preventDefault();
        zoom += e.deltaY > 0 ? -0.08 : 0.08;
        zoom = Math.max(0.6, Math.min(1.6, zoom));
    }, { passive: false });

    /* ---------- 7. 控制按钮 ---------- */
    var zoomIn = document.getElementById("zoomIn");
    var zoomOut = document.getElementById("zoomOut");
    var reset = document.getElementById("resetBall");

    if (zoomIn) {
        zoomIn.addEventListener("click", function () {
            zoom = Math.min(1.6, zoom + 0.15);
        });
    }
    if (zoomOut) {
        zoomOut.addEventListener("click", function () {
            zoom = Math.max(0.6, zoom - 0.15);
        });
    }
    if (reset) {
        reset.addEventListener("click", function () {
            zoom = 1;
            rotX = -12;
            rotY = 0;
        });
    }

    /* ---------- 8. 弹窗 ---------- */
    function openModal(poet) {
        document.getElementById("mPortrait").src = poet.portrait;
        document.getElementById("mPortrait").alt = poet.name + "画像";
        document.getElementById("mName").innerHTML =
            poet.name + '<small>' + poet.pinyin + '</small>';
        document.getElementById("mDynasty").textContent =
            poet.dynasty + " · " + poet.years + " · " + poet.tag;
        document.getElementById("mIntro").textContent = poet.intro;

        var html = "";
        poet.works.forEach(function (work) {
            html += '<div class="m-work">' +
                    '<p class="w-title">' + work.title + '</p>' +
                    '<p class="w-line">' + work.line + '</p>' +
                    '</div>';
        });
        document.getElementById("mWorks").innerHTML = html;

        modal.classList.add("open");
        document.body.style.overflow = "hidden";

        // 弹窗打开：暂停星图动画，把焦点移到关闭按钮，便于键盘操作
        modalOpen = true;
        lastFocus = document.activeElement;
        var closeBtn = document.getElementById("mClose");
        if (closeBtn) {
            closeBtn.focus();
        }
    }

    function closeModal() {
        modal.classList.remove("open");
        document.body.style.overflow = "";

        modalOpen = false;
        startRender();
        if (lastFocus && lastFocus.focus) {
            lastFocus.focus();
        }
    }

    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        document.getElementById("mClose").addEventListener("click", closeModal);
        // 弹窗内只有关闭按钮可聚焦，Tab 键保持在弹窗内
        modal.addEventListener("keydown", function (e) {
            if (e.key === "Tab" && modal.classList.contains("open")) {
                e.preventDefault();
                document.getElementById("mClose").focus();
            }
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && modal.classList.contains("open")) {
                closeModal();
            }
        });
    }

    /* ---------- 9. 响应式半径 ---------- */
    function resize() {
        var size = Math.min(stage.clientWidth, stage.clientHeight);
        RADIUS = Math.max(150, size * 0.4);
        // 重新设置经纬线尺寸
        var rings = sphere.querySelectorAll(".ring");
        for (var i = 0; i < rings.length; i++) {
            rings[i].style.width = RADIUS * 2 + "px";
            rings[i].style.height = RADIUS * 2 + "px";
            rings[i].style.marginLeft = -RADIUS + "px";
            rings[i].style.marginTop = -RADIUS + "px";
        }
    }

    /* ---------- 启动 ---------- */
    drawRings();
    buildNodes();
    resize();
    startRender();

    // 星图滚出视口时暂停动画循环，节省 CPU 与电量
    if ("IntersectionObserver" in window) {
        var stageObserver = new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            if (visible) {
                startRender();
            }
        }, { threshold: 0.01 });
        stageObserver.observe(stage);
    }

    window.addEventListener("resize", resize);
})();
