(function () {
    "use strict";
    var navToggle = document.getElementById("navToggle");
    var siteNav = document.getElementById("siteNav");

    if (navToggle && siteNav) {
        navToggle.addEventListener("click", function () {
            siteNav.classList.toggle("open");
        });
        siteNav.addEventListener("click", function (e) {
            if (e.target.tagName === "A") {
                siteNav.classList.remove("open");
            }
        });
    }
    var themeBtn = document.getElementById("themeToggle");
    var THEME_KEY = "wenmai-theme";

    function applyTheme(isNight) {
        document.body.classList.toggle("night", isNight);
        if (themeBtn) {
            themeBtn.textContent = isNight ? "日" : "夜";
            themeBtn.title = isNight ? "切换回宣纸模式" : "切换到夜展模式";
        }
    }

    var savedTheme = null;
    try {
        savedTheme = window.localStorage.getItem(THEME_KEY);
    } catch (err) {
        savedTheme = null;
    }
    applyTheme(savedTheme === "night");

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            var isNight = !document.body.classList.contains("night");
            applyTheme(isNight);
            try {
                window.localStorage.setItem(THEME_KEY, isNight ? "night" : "paper");
            } catch (err) {
            }
        });
    }

    var revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealItems.forEach(function (item, index) {
            item.style.transitionDelay = (index % 4) * 90 + "ms";
            revealObserver.observe(item);
        });
    } else {
        revealItems.forEach(function (item) {
            item.classList.add("is-visible");
        });
    }
    var counters = document.querySelectorAll("[data-count]");

    function countUp(el) {
        var target = parseInt(el.getAttribute("data-count"), 10) || 0;
        var start = null;
        var duration = 1500;

        function step(timestamp) {
            if (!start) {
                start = timestamp;
            }
            var progress = Math.min((timestamp - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        }
        window.requestAnimationFrame(step);
    }

    if (counters.length && "IntersectionObserver" in window) {
        var countObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    countUp(entry.target);
                    countObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(function (el) {
            countObserver.observe(el);
        });
    } else {
        counters.forEach(function (el) {
            el.textContent = el.getAttribute("data-count");
        });
    }
    var toTop = document.getElementById("toTop");

    if (toTop) {
        window.addEventListener("scroll", function () {
            toTop.classList.toggle("show", window.pageYOffset > 420);
        });

        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
    var quizForm = document.getElementById("quizForm");
    var quizResult = document.getElementById("quizResult");

    if (quizForm && quizResult) {
        var answers = {
            q1: { key: "b", tip: "京剧属于「传统戏剧」，与昆曲、粤剧、藏戏同门类。" },
            q2: { key: "c", tip: "2024 年 12 月，「春节」列入人类非遗名录，中国项目总数达 44 项。" },
            q3: { key: "a", tip: "凸为榫、凹为卯，一榫一卯咬合，不用一钉。" },
            q4: { key: "b", tip: "2022 年，「中国传统制茶技艺及其相关习俗」列入人类非遗。" }
        };

        quizForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var score = 0;
            var detail = [];

            Object.keys(answers).forEach(function (name, index) {
                var picked = quizForm.querySelector('input[name="' + name + '"]:checked');
                var isRight = picked && picked.value === answers[name].key;
                if (isRight) {
                    score += 25;
                }
                detail.push("第 " + (index + 1) + " 题" + (isRight ? "✓ 正确" : "✗ 再想想") +
                    ":" + answers[name].tip);
            });

            var level = score === 100 ? "非遗小行家！" :
                score >= 75 ? "底子不错，可以去看展了。" :
                    score >= 50 ? "刚入门，建议回名录页再逛一圈。" :
                        "别急，长卷才展开第一页。";

            quizResult.innerHTML = "得分：" + score + " 分 —— " + level +
                "<br><span style='font-family: var(--font-sans); font-size: 14px; color: var(--text-soft);'>" +
                detail.join("<br>") + "</span>";
        });

        quizForm.addEventListener("reset", function () {
            quizResult.textContent = "";
        });
    }
    var bookForm = document.getElementById("bookForm");
    var formMsg = document.getElementById("formMsg");

    if (bookForm && formMsg) {
        var dateInput = document.getElementById("visitDate");
        if (dateInput) {
            var today = new Date();
            var yyyy = today.getFullYear();
            var mm = String(today.getMonth() + 1).padStart(2, "0");
            var dd = String(today.getDate()).padStart(2, "0");
            dateInput.min = yyyy + "-" + mm + "-" + dd;
        }
        var level = document.getElementById("level");
        var levelText = document.getElementById("levelText");
        if (level && levelText) {
            level.addEventListener("input", function () {
                levelText.textContent = level.value;
            });
        }

        bookForm.addEventListener("submit", function (e) {
            e.preventDefault();

            var name = document.getElementById("userName").value.trim();
            var phone = document.getElementById("userPhone").value.trim();
            var mail = document.getElementById("userMail").value.trim();
            var date = dateInput ? dateInput.value : "";
            var item = document.getElementById("visitItem").value;

            var problems = [];
            if (name.length < 2) {
                problems.push("请填写真实姓名（至少 2 个字）");
            }
            if (!/^1[3-9]\d{9}$/.test(phone)) {
                problems.push("手机号格式不正确，应为 11 位数字");
            }
            if (!/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(mail)) {
                problems.push("邮箱格式不正确");
            }
            if (!date) {
                problems.push("请选择参观日期");
            }

            if (problems.length) {
                formMsg.style.borderLeftColor = "var(--cinnabar)";
                formMsg.style.background = "rgba(163, 47, 40, 0.1)";
                formMsg.innerHTML = "提交前请检查：<br>" + problems.join("<br>");
            } else {
                formMsg.style.borderLeftColor = "var(--jade)";
                formMsg.style.background = "rgba(79, 107, 82, 0.12)";
                formMsg.innerHTML =
                    "预约已记录（前端演示，未上传服务器）<br>" +
                    "姓名：" + name + " 手机：" + phone + "<br>" +
                    "日期：" + date + " 项目：" + item + " 了解程度：" + (level ? level.value : "-") + " / 5<br>" +
                    "回执会同步发送至 " + mail + "（演示）";
            }

            formMsg.classList.add("show");
            formMsg.scrollIntoView({ behavior: "smooth", block: "center" });
        });

        bookForm.addEventListener("reset", function () {
            formMsg.classList.remove("show");
            formMsg.textContent = "";
            if (levelText && level) {
                levelText.textContent = level.value;
            }
        });
    }
    var checklist = document.getElementById("checklist");
    var progressBar = document.getElementById("progressBar");
    var progressText = document.getElementById("progressText");

    if (checklist && progressBar && progressText) {
        var boxes = checklist.querySelectorAll('input[type="checkbox"]');

        function updateProgress() {
            var checked = 0;
            boxes.forEach(function (box) {
                if (box.checked) {
                    checked += 1;
                }
            });
            var percent = Math.round((checked / boxes.length) * 100);
            progressBar.style.width = percent + "%";
            progressText.textContent = "已点亮 " + checked + " / " + boxes.length + " 项" +
                (checked === boxes.length ? "　—— 八项全收，可以当志愿讲解员了。" : "");
        }

        boxes.forEach(function (box) {
            box.addEventListener("change", updateProgress);
        });

        updateProgress();
    }
    var frames = Array.prototype.slice.call(document.querySelectorAll(".frame"));
    var stageImg = document.getElementById("stageImg");
    var stageTitle = document.getElementById("stageTitle");
    var stageMeta = document.getElementById("stageMeta");
    var stageNo = document.getElementById("stageNo");
    var stagePhoto = document.getElementById("stagePhoto");
    var stagePrev = document.getElementById("stagePrev");
    var stageNext = document.getElementById("stageNext");

    var lightbox = document.getElementById("lightbox");
    var lbImg = document.getElementById("lbImg");
    var lbCap = document.getElementById("lbCap");
    var lbCount = document.getElementById("lbCount");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");

    if (frames.length && stageImg) {
        var current = 0;
        var lbOpen = false;
        var stageAuto = document.getElementById("stageAuto");
        var strip = document.getElementById("filmStrip");
        var autoTimer = null;
        var autoOn = true;
        function pad(num) {
            return (num < 10 ? "0" : "") + num;
        }
        function centerFrame(frame) {
            if (!strip) {
                return;
            }
            var delta = frame.getBoundingClientRect().left - strip.getBoundingClientRect().left;
            strip.scrollTo({
                left: strip.scrollLeft + delta - (strip.clientWidth - frame.clientWidth) / 2,
                behavior: "smooth"
            });
        }
        function showFrame(index) {
            current = (index + frames.length) % frames.length;
            var frame = frames[current];

            frames.forEach(function (item) {
                item.classList.toggle("active", item === frame);
            });

            centerFrame(frame);

            stageImg.style.opacity = 0;
            window.setTimeout(function () {
                stageImg.src = frame.getAttribute("data-img");
                stageImg.alt = frame.getAttribute("data-title");
                stageTitle.textContent = frame.getAttribute("data-title");
                stageMeta.textContent = frame.getAttribute("data-meta");
                stageNo.textContent = pad(current + 1);
                stageImg.style.opacity = 1;
            }, 170);

            if (lbOpen) {
                fillLightbox();
            }
        }
        function stopAuto() {
            if (autoTimer) {
                window.clearInterval(autoTimer);
                autoTimer = null;
            }
        }

        function startAuto() {
            stopAuto();
            if (!autoOn) {
                return;
            }
            autoTimer = window.setInterval(function () {
                if (!lbOpen && !document.hidden) {
                    showFrame(current + 1);
                }
            }, 4000);
        }

        function setAuto(on) {
            autoOn = on;
            if (stageAuto) {
                stageAuto.textContent = on ? "暂停放映" : "自动放映";
                stageAuto.classList.toggle("on", on);
                stageAuto.setAttribute("aria-pressed", on ? "true" : "false");
            }
            if (on) {
                startAuto();
            } else {
                stopAuto();
            }
        }

        if (stageAuto) {
            stageAuto.addEventListener("click", function () {
                setAuto(!autoOn);
            });
        }
        function fillLightbox() {
            var frame = frames[current];
            lbImg.src = frame.getAttribute("data-img");
            lbImg.alt = frame.getAttribute("data-title");
            lbCap.innerHTML = "<b>" + frame.getAttribute("data-title") + "</b>" +
                frame.getAttribute("data-meta");
            lbCount.textContent = pad(current + 1) + " / " + pad(frames.length);
        }

        function openLightbox() {
            lbOpen = true;
            fillLightbox();
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.classList.add("lb-lock");
            lbClose.focus();
        }

        function closeLightbox() {
            lbOpen = false;
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            document.body.classList.remove("lb-lock");
        }
        frames.forEach(function (frame, index) {
            frame.addEventListener("click", function () {
                showFrame(index);
                if (autoOn) {
                    startAuto(); 
                }
            });
        });

        if (stagePrev && stageNext) {
            stagePrev.addEventListener("click", function () {
                showFrame(current - 1);
            });
            stageNext.addEventListener("click", function () {
                showFrame(current + 1);
            });
        }

        if (stagePhoto && lightbox) {
            stagePhoto.addEventListener("click", openLightbox);
            lbClose.addEventListener("click", closeLightbox);
            lbPrev.addEventListener("click", function () {
                showFrame(current - 1);
            });
            lbNext.addEventListener("click", function () {
                showFrame(current + 1);
            });
            lightbox.addEventListener("click", function (e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
            document.addEventListener("keydown", function (e) {
                if (!lbOpen) {
                    return;
                }
                if (e.key === "Escape") {
                    closeLightbox();
                } else if (e.key === "ArrowLeft") {
                    showFrame(current - 1);
                } else if (e.key === "ArrowRight") {
                    showFrame(current + 1);
                }
            });
        }

        showFrame(0);
        var stageArea = document.querySelector(".gallery-stage");
        if (stageArea) {
            stageArea.addEventListener("mouseenter", stopAuto);
            stageArea.addEventListener("mouseleave", function () {
                if (autoOn && !lbOpen) {
                    startAuto();
                }
            });
        }

        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                stopAuto();
            } else if (autoOn) {
                startAuto();
            }
        });
        var reduceMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setAuto(!reduceMotion);
    }
})();
(function () {
    var KEY = "wenmai:bgm";
    var SRC = "audio/liyue.mp3";

    var bgm = document.querySelector("audio[data-bgm]");
    var hasPlayer = !!bgm;   // 首页才有可见播放器
    if (!bgm) {
        bgm = document.createElement("audio");
        bgm.src = SRC;
        bgm.preload = "auto";
        bgm.setAttribute("data-bgm", "ghost");
        bgm.style.display = "none";
        document.body.appendChild(bgm);
    }

    var saved = null;
    try {
        saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
    } catch (e) {
        saved = null;
    }
    var wantPlay = saved ? saved.playing !== false : hasPlayer;
    var resumeAt = 0;
    if (saved && saved.playing) {
        resumeAt = (saved.t || 0) + Math.max(0, (Date.now() - (saved.at || Date.now())) / 1000);
    }

    var autoPaused = false;   
    var userPaused = false;   

    function seek() {
        if (!resumeAt) {
            return;
        }
        var d = bgm.duration;
        var t = resumeAt;
        if (isFinite(d) && d > 1) {
            t = resumeAt % d;  
        }
        try {
            bgm.currentTime = t;
        } catch (e) {  }
        resumeAt = 0;
    }

    if (bgm.readyState >= 1) {
        seek();
    } else {
        bgm.addEventListener("loadedmetadata", seek);
    }

    bgm.addEventListener("play", function () {
        userPaused = false;
    });
    bgm.addEventListener("pause", function () {
        if (!autoPaused && !bgm.ended) {
            userPaused = true;
        }
    });

    function start() {
        if (userPaused || autoPaused) {
            return;
        }
        var p = bgm.play();
        if (p && p.catch) {
            p.catch(function () {  });
        }
    }

    if (wantPlay) {
        start();
    }
    var gestureEvents = ["click", "keydown", "touchstart", "wheel"];
    function onFirstGesture() {
        start();
    }
    function dropGestures() {
        gestureEvents.forEach(function (ev) {
            document.removeEventListener(ev, onFirstGesture);
        });
    }
    if (wantPlay) {
        gestureEvents.forEach(function (ev) {
            document.addEventListener(ev, onFirstGesture);
        });
        bgm.addEventListener("playing", dropGestures);
    }
    function save() {
        try {
            sessionStorage.setItem(KEY, JSON.stringify({
                t: bgm.currentTime || 0,
                playing: !bgm.paused && !bgm.ended,
                at: Date.now()
            }));
        } catch (e) {  }
    }

    setInterval(save, 1000);
    window.addEventListener("pagehide", save);
    window.addEventListener("beforeunload", save);
    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "hidden") {
            save();
        }
    });
    if (!hasPlayer) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bgm-toggle";
        btn.setAttribute("aria-label", "背景音乐开关");

        function paint() {
            var off = bgm.paused;
            btn.classList.toggle("is-off", off);
            btn.setAttribute("aria-pressed", off ? "false" : "true");
            btn.title = off ? "背景音乐已静音，点击继续播放" : "背景音乐播放中，点击静音";
        }

        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            if (bgm.paused) {
                userPaused = false;
                var p = bgm.play();
                if (p && p.catch) {
                    p.catch(function () { });
                }
            } else {
                bgm.pause();
            }
            save();
            paint();
        });

        bgm.addEventListener("play", paint);
        bgm.addEventListener("pause", paint);
        document.body.appendChild(btn);
        paint();
    }

    // 视频联动
    var videos = document.querySelectorAll("video");
    Array.prototype.forEach.call(videos, function (v) {
        v.addEventListener("play", function () {
            if (!bgm.paused) {
                autoPaused = true;
                bgm.pause();
            }
        });

        function backToMusic() {
            if (autoPaused) {
                autoPaused = false;
                if (!userPaused) {
                    start();
                }
            }
        }
        v.addEventListener("pause", backToMusic);
        v.addEventListener("ended", backToMusic);
    });
})();
