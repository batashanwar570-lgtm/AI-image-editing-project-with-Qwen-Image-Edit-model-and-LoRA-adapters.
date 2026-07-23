class API {
  request(url, options = {}) {
    return fetch(url, options);
  }
}

export default API;
