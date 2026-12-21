/* ==========================================================
   公共交互脚本 main.js
   1. 滚动进入视口渐显
   2. 背景古乐开关
   3. 留言表单校验
   ========================================================== */
(function () {
    /* ---------- 1. 滚动渐显 ---------- */
    var revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    } else {
        // 低版本浏览器直接显示
        revealItems.forEach(function (item) {
            item.classList.add("visible");
        });
    }

    /* ---------- 2. 背景古乐开关 ---------- */
    var audio = document.getElementById("bgm");
    var audioBtn = document.getElementById("audioToggle");

    if (audio && audioBtn) {
        audioBtn.addEventListener("click", function () {
            if (audio.paused) {
                var playPromise = audio.play();
                audioBtn.textContent = "❚❚ 暂停古音";
                audioBtn.classList.add("playing");
                if (playPromise && playPromise.catch) {
                    // 浏览器拒绝播放或素材加载失败时，恢复按钮为未播放状态
                    playPromise.catch(function () {
                        audioBtn.textContent = "▶ 播放古音";
                        audioBtn.classList.remove("playing");
                    });
                }
            } else {
                audio.pause();
                audioBtn.textContent = "▶ 播放古音";
                audioBtn.classList.remove("playing");
            }
        });
    }

    /* ---------- 3. 留言表单校验 ---------- */
    var form = document.getElementById("contactForm");

    if (form) {
        var msg = document.getElementById("formMsg");

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            var name = form.userName.value.trim();
            var email = form.userEmail.value.trim();
            var content = form.userContent.value.trim();
            var emailRule = /^[\w.-]+@[\w-]+(\.[\w-]+)+$/;

            if (name === "") {
                showMsg("请填写您的称呼", true);
                markInvalid(form.userName);
                return;
            }
            if (!emailRule.test(email)) {
                showMsg("请输入正确的邮箱地址", true);
                markInvalid(form.userEmail);
                return;
            }
            if (content.length < 5) {
                showMsg("留言至少 5 个字哦", true);
                markInvalid(form.userContent);
                return;
            }

            clearInvalid();
            form.reset();
            showMsg("留言已提交，感谢您对古典诗词的关注！", false);
        });

        // 点击“重置”时同时清空提示文字与校验状态
        form.addEventListener("reset", function () {
            clearInvalid();
            msg.textContent = "";
            msg.className = "form-msg";
        });

        // 用户重新输入时移除该输入框的错误标记
        form.addEventListener("input", function (e) {
            if (e.target && e.target.removeAttribute) {
                e.target.removeAttribute("aria-invalid");
            }
        });

        function markInvalid(field) {
            clearInvalid();
            field.setAttribute("aria-invalid", "true");
            field.focus();
        }

        function clearInvalid() {
            var fields = form.querySelectorAll("[aria-invalid]");
            for (var i = 0; i < fields.length; i++) {
                fields[i].removeAttribute("aria-invalid");
            }
        }

        function showMsg(text, isError) {
            msg.textContent = text;
            msg.className = isError ? "form-msg error" : "form-msg";
        }
    }

    /* ---------- 4. 页脚年份 ---------- */
    var yearNode = document.getElementById("year");
    if (yearNode) {
        yearNode.textContent = new Date().getFullYear();
    }
})();
