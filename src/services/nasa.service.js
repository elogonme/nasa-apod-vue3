import axios from "axios";

// NASA moved APOD from api.nasa.gov/planetary/apod to science.nasa.gov.
// The new endpoint ignores ?date= (and api_key), so a single day is fetched by path:
//   /apod-basic/YYMMDD     -> one object (404 if not published yet)
//   /apod-basic?per_page=1 -> array holding the latest entry
const apiClient = axios.create({
  baseURL: "https://science.nasa.gov/wp-json/wp/v2/apod-basic",
  withCredentials: false,
  headers: {
    Accept: "application/json",
  },
});

const getLatest = () =>
  apiClient.get("", { params: { per_page: 1 } }).then((res) => res.data[0]);

export default {
  // date: "YYYY-MM-DD", or empty for the latest picture. Resolves to the APOD object.
  getPicture(date) {
    if (!date) return getLatest();
    const yymmdd = date.slice(2).replaceAll("-", "");
    return apiClient
      .get(`/${yymmdd}`)
      .then((res) => (Array.isArray(res.data) ? res.data[0] : res.data))
      .catch((error) => {
        // Today's picture may not be posted yet in the viewer's time zone.
        if (error.response?.status === 404) return getLatest();
        throw error;
      });
  },
};
