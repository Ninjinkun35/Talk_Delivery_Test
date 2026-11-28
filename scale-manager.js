// スマートフォン・タブレットの判定
function isMobileDevice() {

    const ua = navigator.userAgent;

    // Windows端末は必ずPCとして扱う
    if (/Windows/i.test(ua)) {
        return false;
    }

    // iPhone・iPad・Androidの判定
    const isMobileUA =
        /iPhone|iPad|iPod|Android/i.test(ua);

    // デスクトップ表示のiPad・iPhoneへの対応
    const isAppleMobile =
        /Macintosh/i.test(ua) &&
        navigator.maxTouchPoints > 1;

    return isMobileUA || isAppleMobile;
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

});