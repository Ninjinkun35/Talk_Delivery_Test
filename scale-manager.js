// スマートフォン・タブレットの判定
function isMobileDevice() {

    const ua = navigator.userAgent;

    // User-Agentによる判定
    const isMobileUA =
        /iPhone|iPad|iPod|Android|Mobile/i.test(ua);

    // iPadなどのデスクトップ表示への対応
    const isIPad =
        /Macintosh/i.test(ua) &&
        navigator.maxTouchPoints > 1;

    // タッチ操作が主な入力手段かどうか
    const isTouchDevice =
        navigator.maxTouchPoints > 0 &&
        window.matchMedia("(pointer: coarse)").matches &&
        window.matchMedia("(hover: none)").matches;

    return isMobileUA || isIPad || isTouchDevice;
}


// 画面サイズの調整
function adjustScale() {

    const baseWidth = 1600;
    const baseHeight = 900;

    const winWidth = window.innerWidth;
    const winHeight = window.innerHeight;

    const html = document.documentElement;
    const body = document.body;

    const isMobile = isMobileDevice();

    // HTMLとbodyの両方にクラスを設定
    html.classList.toggle("mobile-layout", isMobile);
    body.classList.toggle("mobile-layout", isMobile);

    // スマートフォン・タブレット
    if (isMobile) {

        body.style.transform = "";
        body.style.left = "";
        body.style.top = "";
        body.style.transformOrigin = "";

        return;
    }

    // PC：従来通り16:9を維持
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


// ページ読み込み時
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded", adjustScale
    );
} else {
    adjustScale();
}

// 画面サイズ変更時
window.addEventListener("resize", adjustScale);

window.addEventListener("DOMContentLoaded", () => {

    alert(
        "端末判定：" +
        (isMobileDevice() ? "スマホ" : "PC") +
        "\n\nタッチポイント数：" +
        navigator.maxTouchPoints +
        "\n\nUser-Agent：" +
        navigator.userAgent
    );

});