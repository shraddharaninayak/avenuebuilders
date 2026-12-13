import { Link } from 'react-router-dom';
import { projects, STATUS } from '../data/projects.js';

const order = { ongoing: 0, upcoming: 1, completed: 2 };

export default function ReraProjects() {
  const rows = [...projects].filter((p) => p.type !== 'Plotted Layout').sort((a, b) => order[a.status] - order[b.status]);
  return (
    <div className="rera-wrap">
      <table className="rera-table">
        <thead><tr><th scope="col">Project</th><th scope="col">Location</th><th scope="col">Status</th><th scope="col">MahaRERA No.</th><th scope="col"><span className="sr-only">Details</span></th></tr></thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.slug}>
              <td className="rn"><Link to={p.href}>{p.name}</Link></td>
              <td data-label="Location">{p.location}</td>
              <td data-label="Status"><span className={`badge badge--${p.status}`}>{STATUS[p.status]}</span></td>
              <td data-label="RERA">
                {p.rera ? (<><span className="rera-no">{p.rera}</span>{p.reraNote && <div className="note" style={{ margin: '0.3rem 0 0' }}>{p.reraNote}</div>}</>) : <span className="rera-pending">To be supplied</span>}
              </td>
              <td><Link className="link-arrow" to={p.href}>Details</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
