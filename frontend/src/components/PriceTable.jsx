export default function PriceTable({ prices }) {
  if (!prices.length) {
    return <p>No price data available</p>;
  }

  return (
    <table border="1" style={{ marginBottom: "20px" }}>
      <thead>
        <tr>
          <th>Site</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {prices.map((p, i) => (
          <tr key={i}>
            <td>{p.site}</td>
            <td>{p.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}