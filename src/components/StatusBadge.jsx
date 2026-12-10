const GAYA_STATUS = {
  Menunggu: 'badge-menunggu',
  Diproses: 'badge-diproses',
  Selesai: 'badge-selesai',
  Ditolak: 'badge-ditolak',
}

function StatusBadge({ status }) {
  const kelasStatus = GAYA_STATUS[status] || 'badge-menunggu'

  return <span className={`status-badge ${kelasStatus}`}>{status}</span>
}

export default StatusBadge