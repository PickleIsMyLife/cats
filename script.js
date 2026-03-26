const intro = document.getElementById("intro");
const gallery = document.getElementById("gallery");
const final = document.getElementById("final");

const introDuration = 3600;
const galleryDuration = 7000;
const fadeDuration = 800;

setTimeout(() => {
  if (intro) {
    intro.classList.remove("show");
    setTimeout(() => intro.classList.add("gone"), fadeDuration);
  }

  setTimeout(() => {
    if (gallery) gallery.classList.remove("hidden");
  }, fadeDuration);
}, introDuration);

const galleryStart = introDuration + fadeDuration;
const galleryEnd = galleryStart + galleryDuration;

setTimeout(() => {
  if (gallery) {
    gallery.classList.add("hidden");
    setTimeout(() => {
      gallery.classList.add("gone");
      if (final) {
        final.classList.add("show");
        requestAnimationFrame(() => final.classList.add("visible"));
      }
    }, fadeDuration);
  } else if (final) {
    final.classList.add("show");
    requestAnimationFrame(() => final.classList.add("visible"));
  }
}, galleryEnd);
