export default function Tabla({ data }) {
  return (
    <>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
          {
            data.map((item) => (
                <tr>
                <td>{item}</td>
                </tr>
            ))
          }
        </tbody>
      </table>
    </>
  );
}
