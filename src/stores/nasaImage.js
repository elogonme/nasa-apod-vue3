import { defineStore } from "pinia";
import NasaService from "../services/nasa.service";

// The new API returns the explanation as HTML ("<strong>Explanation:</strong> ...").
const htmlToText = (html = "") => {
  const text = new DOMParser().parseFromString(html, "text/html").body
    .textContent;
  return text.replace(/^\s*Explanation:\s*/, "").trim();
};

// hdurl is a resizable asset URL (?w=3828&h=3798...); ask for a smaller copy for the page.
const sizedImage = (url, width) => {
  if (!url) return "";
  try {
    const u = new URL(url);
    u.searchParams.set("w", width);
    u.searchParams.delete("h");
    return u.toString();
  } catch {
    return url;
  }
};

export const useNasaImage = defineStore("nasaImage", {
  state: () => ({
    image: "",
    description: "",
    date: "",
    title: "",
    hdurl: "",
    mediaType: "",
    permalink: "",
    loading: false,
  }),
  actions: {
    getImage(date) {
      this.loading = true;
      NasaService.getPicture(date)
        .then((apod) => {
          this.title = apod.title;
          // `url` is now the article page; the picture (or video thumbnail) is in hdurl.
          this.image = sizedImage(apod.hdurl, 1200);
          this.hdurl = apod.hdurl;
          this.description = htmlToText(apod.explanation);
          this.date = apod.date;
          this.mediaType = apod.media_type;
          this.permalink = apod.permalink;
          this.loading = false;
        })
        .catch((error) => {
          this.loading = false;
          console.log(error);
        });
    },
  },
});
