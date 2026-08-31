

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
