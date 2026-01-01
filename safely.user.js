// ==UserScript==
// @name         Safely
// @namespace    http://bdstudios.nl
// @version      1.0
// @description  Removes all images from r34
// @match        *://rule34.xxx/*
// @match        *://*.rule34.xxx/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function removeAllImgs() {
        const imgs = document.querySelectorAll('img');
        for (const img of imgs) {
            img.remove();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', removeAllImgs, { once: true });
    } else {
        removeAllImgs();
    }

    const observer = new MutationObserver(muts => {
        for (const m of muts) {
            if (m.addedNodes && m.addedNodes.length) {
                m.addedNodes.forEach(node => {
                    if (node.nodeType === 1) { // element
                        if (node.tagName.toLowerCase() === 'img') node.remove();
                        const descendants = node.querySelectorAll && node.querySelectorAll('img');
                        if (descendants && descendants.length) {
                            descendants.forEach(i => i.remove());
                        }
                    }
                });
            }
        }
    });

    observer.observe(document.documentElement || document.body, {
        childList: true,
        subtree: true
    });

    setInterval(removeAllImgs, 2000);
})();
