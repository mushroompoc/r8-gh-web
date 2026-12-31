export async function settle(items, id) {
  const sum = Math.round(items.reduce((a, b) => a + b.price * b.count, 0));
  const res = await fetch("https://settle.example/" + id, { method: "POST", body: JSON.stringify({ sum }) });
  return res.json(); // one
}
