

const message = `Ruqayah, I know you were giving me hints about you loving me, but I was ignoring it because I was afraid to lose you, because most relationships end.

But ours will never, because I really love you.

I love you from the deepest point in my heart.

You're the most beautiful girl my eyes have seen.

I love the way you talk to me, even if it's a bit silly, but I love that.

I love how your voice sounds when you're talking to me.

I love how your eyes look when I'm looking at them — it's like I'm seeing the world through them.

I love everything about you.

Your beloved ADAM ♡`;




function highlightName(text) {

    return text.replace(
        /ruqayah/gi,
        '<span class="highlight">RUQAYAH</span>'
    );

}



document.getElementById("loveMessage").innerHTML =
    highlightName(message);


/* Touch / pointer tap effect: creates a transient ripple at the contact point */
(function () {

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastPointer = null; // {x,y,t}
    let isPointerDown = false;
    let isScrolling = false;
    let scrollEndTimer = null;

    // create a persistent follow element that tracks the touch during drag/scroll
    const followEl = document.createElement('div');
    followEl.className = 'touch-follow';
    followEl.innerHTML = '<span class="follow-heart">♡</span>';
    followEl.style.left = '-9999px';
    followEl.style.top = '-9999px';
    document.body.appendChild(followEl);

    function createTouchEffect(x, y) {
        if (prefersReduced) return;

        // soft glowing background
        const glow = document.createElement('div');
        glow.className = 'touch-glow';
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';

        document.body.appendChild(glow);

        glow.addEventListener('animationend', function () {
            if (glow && glow.parentNode) glow.parentNode.removeChild(glow);
        }, { once: true });

        // spawn a few small hearts that pop and float upward
        const heartCount = 3;
        for (let i = 0; i < heartCount; i++) {
            const h = document.createElement('div');
            h.className = 'touch-heart';
            h.innerText = ['♡','♥'][Math.floor(Math.random()*2)];

            // randomize size, rotation, and slight horizontal offset
            const size = 18 + Math.round(Math.random()*22); // 18-40px
            const offsetX = -18 + Math.round(Math.random()*36); // -18 to 18
            const delay = Math.round(Math.random()*140); // ms
            const rot = -20 + Math.round(Math.random()*40);

            h.style.fontSize = size + 'px';
            h.style.left = (x + offsetX) + 'px';
            h.style.top = y + 'px';
            h.style.transform = `translate3d(-50%, -50%, 0) rotate(${rot}deg) scale(0.9)`;
            h.style.animationDelay = delay + 'ms';

            document.body.appendChild(h);

            h.addEventListener('animationend', function () {
                if (h && h.parentNode) h.parentNode.removeChild(h);
            }, { once: true });
        }
    }

    // Update last pointer position so scroll effects can use it
    window.addEventListener('pointermove', function (e) {
        if (e.isPrimary === false) return;
        lastPointer = { x: e.clientX, y: e.clientY, t: Date.now() };
        // move persistent follow element if visible
        if (followEl.classList.contains('visible')) {
            followEl.style.left = lastPointer.x + 'px';
            followEl.style.top = lastPointer.y + 'px';
        }
    }, { passive: true });

    // Use pointerdown to cover touch and pen; passive to avoid blocking
    window.addEventListener('pointerdown', function (e) {
        if (e.isPrimary === false) return;
        lastPointer = { x: e.clientX, y: e.clientY, t: Date.now() };
        isPointerDown = true;
        // show follow element and position it
        followEl.style.left = e.clientX + 'px';
        followEl.style.top = e.clientY + 'px';
        followEl.classList.add('visible');
        createTouchEffect(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('pointerup', function (e) {
        if (e.isPrimary === false) return;
        isPointerDown = false;
        // hide follow element shortly after lift
        setTimeout(() => followEl.classList.remove('visible'), 120);
        // spawn a final pop where the pointer was
        if (lastPointer) createTouchEffect(lastPointer.x, lastPointer.y);
    }, { passive: true });

    window.addEventListener('pointercancel', function () {
        isPointerDown = false;
        followEl.classList.remove('visible');
    });

    // Throttled scroll-triggered effect. Uses recent pointer location if available.
    let lastScrollFire = 0;
    const SCROLL_THROTTLE = 160; // ms

    window.addEventListener('scroll', function () {
        const now = Date.now();
        if (now - lastScrollFire < SCROLL_THROTTLE) return;
        lastScrollFire = now;

        if (prefersReduced) return;

        // mark as scrolling and show followEl at pointer (or default position)
        isScrolling = true;
        if (lastPointer && (now - lastPointer.t) < 1000) {
            followEl.style.left = lastPointer.x + 'px';
            followEl.style.top = lastPointer.y + 'px';
        } else {
            // place near lower-center when there's no recent pointer
            followEl.style.left = Math.round(window.innerWidth * 0.5) + 'px';
            followEl.style.top = Math.round(window.innerHeight * 0.72) + 'px';
        }
        followEl.classList.add('visible');

        // reset scroll end timer
        if (scrollEndTimer) clearTimeout(scrollEndTimer);
        scrollEndTimer = setTimeout(() => {
            isScrolling = false;
            followEl.classList.remove('visible');
            // spawn final effect where the follow was
            const rectX = parseInt(followEl.style.left, 10) || Math.round(window.innerWidth*0.5);
            const rectY = parseInt(followEl.style.top, 10) || Math.round(window.innerHeight*0.7);
            createTouchEffect(rectX, rectY);
        }, 140);
    }, { passive: true });

})();