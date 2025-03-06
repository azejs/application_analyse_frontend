import axios from 'axios';

const API_PREFIX = 'http://localhost:8000';

const post = (path, data, params) => {
  const url = `${API_PREFIX}${path}`;

  return axios({
    method: 'post',
    url,
    data,
    params,
    headers: {
      'Content-Type': 'application/json', // Envoi du contenu en JSON
    },
    withCredentials: true, // Permet le transfert des cookies
  }).then((resp) => resp.data);
};

const get = (path, params) => {
  const url = `${API_PREFIX}${path}`;

  return axios({
    method: 'get',
    url,
    params,
    headers: {
      'Content-Type': 'application/json', // Envoi du contenu en JSON
    },
    withCredentials: true,
  }).then((resp) => resp.data);
};
export { post, get };
