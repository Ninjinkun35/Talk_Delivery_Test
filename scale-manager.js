// スマートフォン・タブレットの判定
function isMobileDevice() {

    const ua = navigator.userAgent;

    // iPhone・iPad・Androidなどの判定
    const isMobile =
        /iPhone|iPad|iPod|Android|Mobile/i.test(ua);

    // PCとして認識されるiPadへの対応
    const isIPad =
        /Macintosh/i.test(ua) &&
        navigator.maxTouchPoints > 1;

    return isMobile || isIPad;
}


// 画面サイズの調整
function adjustScale() {

    const baseWidth = 1600;
    const baseHeight = 900;

    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    const body = document.body;

    // スマートフォン・タブレットの場合
    if (isMobileDevice()) {

        body.classList.add("mobile-layout");

        // PC用の縮小処理を解除
        body.style.transform = "";
        body.style.left = "";
        body.style.top = "";
        body.style.transformOrigin = "";

        return;
    }

    // PCの場合
    body.classList.remove("mobile-layout");

    // 従来通り16:9の画面を維持
    const scale = Math.min(
        winWidth / baseWidth,
        winHeight / baseHeight
    );

    body.style.transform =
        `translate(-50%, -50%) scale(${scale})`;

    body.style.left = "50%";
    body.style.top = "50%";
    body.style.transformOrigin = "center center";
}


// 画面サイズ変更時
window.addEventListener("resize", adjustScale);

// ページ読み込み時
window.addEventListener("DOMContentLoaded", adjustScale);