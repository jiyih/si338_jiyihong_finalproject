/*
museum collective - main.js
Loaded on every page with "defer", after data.js.

  1. Sidebar: builds the museum + artist lists from data.js and marks the
     current page with aria-current.
  2. Artist page: reads ?id= from the URL and fills in the title, bio,
     works, images and Previous / Next links.
  3. Missing images: swaps a broken image for a labeled placeholder so you
     can see which file still needs adding while you build.
  4. Floor plan: links each museum room to its page.

Citation: starter structure drafted with help from Claude (Anthropic).
*/

(function () {
    "use strict";

    const params = new URLSearchParams(window.location.search);
    const currentId = params.get("id");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    function artistUrl(artist) {
        return "artist.html?id=" + artist.id;
    }


    /* ---------- 1. Sidebar ---------- */

    function buildSidebar() {
        const museumList = document.querySelector("[data-museum-list]");
        const artistList = document.querySelector("[data-artist-list]");
        const floorPlanLink = document.querySelector("[data-floorplan-link]");

        if (museumList) {
            museumList.innerHTML = museums.map(function (museum) {
                // Link a museum to the first artist seen there, if there is one
                const artist = artists.find(function (a) { return a.museum === museum.id; });

                if (!artist) {
                    return "<li><span class=\"no-link\">" + museum.name + "</span></li>";
                }
                // Underline the museum when it's the page you're on and that
                // page isn't already underlined in the artist list
                const isCurrent = currentPage === "artist.html" &&
                    artist.id === currentId && artist.inArtistList === false;
                const current = isCurrent ? " aria-current=\"page\"" : "";
                return "<li><a href=\"" + artistUrl(artist) + "\"" + current + ">" + museum.name + "</a></li>";
            }).join("");
        }

        if (artistList) {
            // Skip pages marked inArtistList: false (e.g. Noguchi, which is
            // listed as a museum instead)
            artistList.innerHTML = artists.filter(function (artist) {
                return artist.inArtistList !== false;
            }).map(function (artist) {
                const isCurrent = currentPage === "artist.html" && artist.id === currentId;
                const current = isCurrent ? " aria-current=\"page\"" : "";
                return "<li><a href=\"" + artistUrl(artist) + "\"" + current + ">" + artist.name + "</a></li>";
            }).join("");
        }

        if (floorPlanLink && currentPage === "floorplan.html") {
            floorPlanLink.setAttribute("aria-current", "page");
        }

        // Header links (My top 4, About me)
        document.querySelectorAll(".site-header a").forEach(function (link) {
            if (link.getAttribute("href") === currentPage && currentPage !== "index.html") {
                link.setAttribute("aria-current", "page");
            }
        });
    }


    /* ---------- 2. Artist page ---------- */

    function buildArtistPage() {
        const info = document.querySelector("[data-artist-info]");
        const gallery = document.querySelector("[data-artist-gallery]");

        if (!info || !gallery) {
            return; // not on artist.html
        }

        let index = artists.findIndex(function (a) { return a.id === currentId; });

        // No id or a bad id: fall back to the first artist
        if (index === -1) {
            index = 0;
        }

        const artist = artists[index];
        const prev = artists[(index - 1 + artists.length) % artists.length];
        const next = artists[(index + 1) % artists.length];

        document.title = artist.name + " | museum collective";

        let html = "<h1>" + artist.title + "</h1>";
        html += "<div class=\"bio\">" + artist.bio + "</div>";

        if (artist.note) {
            html += "<p class=\"note\">" + artist.note.text +
                    " <a href=\"" + artist.note.href + "\">here</a></p>";
        }

        if (artist.works.length) {
            html += "<div class=\"details\"><h2>Works</h2><ul class=\"works\">" +
                artist.works.map(function (w) { return "<li>" + w + "</li>"; }).join("") +
                "</ul></div>";
        }

        // Visible text stays short like the mockup; the hidden span tells
        // screen reader users where the link goes.
        html += "<nav class=\"pager\" aria-label=\"Artists\">" +
            "<a href=\"" + artistUrl(prev) + "\" rel=\"prev\"><span aria-hidden=\"true\">←</span> Previous" +
            "<span class=\"visually-hidden\">: " + prev.name + "</span></a>" +
            "<a href=\"" + artistUrl(next) + "\" rel=\"next\">Next" +
            "<span class=\"visually-hidden\">: " + next.name + "</span> <span aria-hidden=\"true\">→</span></a>" +
            "</nav>";

        info.innerHTML = html;

        // "ratio" (optional) crops the photo to the same shape as in Figma,
        // e.g. "600 / 760". Without it the photo keeps its own shape.
        // "position" (optional) picks which part of a cropped photo shows,
        // e.g. "center bottom" or "center 30%". The default is the middle.
        //
        // Files ending in .mp4 / .webm / .mov become a <video>: muted and
        // looping like a moving photo, with controls so it can be paused
        // (WCAG 2.2.2). It only autoplays if the visitor hasn't turned on
        // "reduce motion" in their system settings. "poster" (optional) is
        // the still shown while it loads.
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        gallery.innerHTML = artist.images.map(function (img) {
            let css = "";
            if (img.ratio) { css += "aspect-ratio: " + img.ratio + ";"; }
            if (img.position) { css += " object-position: " + img.position + ";"; }
            const style = css ? " style=\"" + css.trim() + "\"" : "";

            if (/\.(mp4|webm|mov)$/i.test(img.src)) {
                const poster = img.poster ? " poster=\"" + img.poster + "\"" : "";
                const autoplay = reduceMotion ? "" : " autoplay";
                return "<video src=\"" + img.src + "\"" + poster + style +
                       " aria-label=\"" + img.alt + "\"" +
                       " muted loop playsinline controls preload=\"metadata\"" + autoplay + "></video>";
            }

            return "<img src=\"" + img.src + "\" alt=\"" + img.alt + "\"" + style + " loading=\"lazy\">";
        }).join("");

        gallery.setAttribute("aria-label", "Photos of " + artist.name + "'s work");
    }


    /* ---------- 3. Missing images (development helper) ---------- */

    function flagMissingImages() {
        document.querySelectorAll(".gallery img").forEach(function (img) {
            function swap() {
                const placeholder = document.createElement("div");
                placeholder.className = "img-missing";
                placeholder.textContent = "Missing image: " + img.getAttribute("src");
                placeholder.style.aspectRatio = img.style.aspectRatio || "4 / 5";
                img.replaceWith(placeholder);
            }

            // The image may have already failed before this code ran
            if (img.complete && img.naturalWidth === 0) {
                swap();
            } else {
                img.addEventListener("error", swap);
            }
        });
    }


    /* ---------- 4. Floor plan ---------- */

    // Gives each museum room the same link as the sidebar: the first artist
    // seen at that museum. A room with no page yet keeps no href, so it
    // isn't a link: it can't be tabbed to and doesn't highlight on hover.
    function buildFloorPlan() {
        document.querySelectorAll(".room[data-museum]").forEach(function (room) {
            const artist = artists.find(function (a) {
                return a.museum === room.getAttribute("data-museum");
            });

            if (artist) {
                room.setAttribute("href", artistUrl(artist));
            }
        });
    }


    buildSidebar();
    buildArtistPage();
    buildFloorPlan();
    flagMissingImages();
}());
