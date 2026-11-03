
export async function fetchAll(requests: (string | URL | Request)[]) {
  return await Promise.all(
    requests.map(r => fetch(r))
  );
}

const ret = await fetchAll([
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/posts/2',
  'https://jsonplaceholder.typicode.com/posts/3'
]);

for (const result of ret) {
  if (result.ok) {
    console.log(`Request succeeded with status: ${result.status}`);
    const contents = await result.text();
    console.log(`contents: ${contents}`);
  } else {
    console.error(`Request failed with error: ${result.statusText}`);
  }
}
