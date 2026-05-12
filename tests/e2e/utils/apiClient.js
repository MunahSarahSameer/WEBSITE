async function postForm(request, endpoint, data) {
  return await request.post(endpoint, {
    data,
  });
}

module.exports = { postForm };