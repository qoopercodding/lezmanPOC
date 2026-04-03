import { useState } from 'react'
import './admin.css'

interface Client {
  id: string
  name: string
  address: string
  phone: string
  package: string
  status: 'active' | 'inactive'
  since: string
}

const mockClients: Client[] = [
  { id: '12345', name: 'Jan Kowalski', address: 'ul. Mickiewicza 12/3, Leżajsk', phone: '601 234 567', package: 'Światłowód 150/50', status: 'active', since: '2024-03-01' },
  { id: '12346', name: 'Anna Nowak', address: 'ul. Kościuszki 8, Leżajsk', phone: '601 111 222', package: 'Światłowód 250/50', status: 'active', since: '2023-06-15' },
  { id: '12347', name: 'Marek Jabłoński', address: 'ul. 3 Maja 15/7, Leżajsk', phone: '602 345 678', package: 'Internet Radiowy', status: 'active', since: '2022-01-10' },
  { id: '12348', name: 'Zofia Wójcik', address: 'ul. Polna 22, Leżajsk', phone: '603 456 789', package: 'Światłowód 150/50', status: 'active', since: '2025-09-01' },
  { id: '12349', name: 'Piotr Wiśniewski', address: 'ul. Ogrodowa 22, Leżajsk', phone: '602 333 444', package: 'Internet Radiowy', status: 'active', since: '2024-11-01' },
  { id: '12350', name: 'Maria Kowalczyk', address: 'ul. Słoneczna 5/12, Leżajsk', phone: '603 555 666', package: 'Światłowód 250/50', status: 'active', since: '2023-02-15' },
  { id: '12351', name: 'Tomasz Zieliński', address: 'ul. Mickiewicza 34, Leżajsk', phone: '604 777 888', package: 'Światłowód 150/50 + IPTV', status: 'active', since: '2022-07-01' },
  { id: '12352', name: 'Katarzyna Lis', address: 'ul. Lwowska 9, Leżajsk', phone: '605 888 999', package: 'Światłowód 150/50', status: 'active', since: '2025-01-15' },
  { id: '12353', name: 'Adam Mazur', address: 'ul. Rzeszowska 44, Leżajsk', phone: '606 111 333', package: 'Internet Radiowy + IPTV', status: 'active', since: '2021-05-01' },
  { id: '12354', name: 'Ewa Mazurek', address: 'ul. Polna 7, Nowa Sarzyna', phone: '605 999 000', package: 'Internet Radiowy', status: 'inactive', since: '2023-03-01' },
  { id: '12355', name: 'Krzysztof Adamski', address: 'ul. Kolejowa 3, Leżajsk', phone: '607 222 444', package: 'Światłowód 250/50 + IPTV', status: 'active', since: '2024-06-01' },
  { id: '12356', name: 'Agnieszka Pawlak', address: 'ul. Kwiatowa 18, Leżajsk', phone: '608 333 555', package: 'Światłowód 150/50', status: 'active', since: '2025-02-01' },
]

export default function AdminClients() {
  const [search, setSearch] = useState('')

  const filtered = mockClients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.id.includes(search)
  )

  return (
    <div className="admin-clients">
      <div className="page-header-row">
        <h1 className="page-title">Lista klientów</h1>
        <div className="admin-client-count">{mockClients.filter(c => c.status === 'active').length} aktywnych</div>
      </div>

      <div className="admin-search-wrap">
        <input
          type="text"
          placeholder="Szukaj po nazwisku, telefonie lub numerze klienta..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="admin-search"
        />
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nr</th>
              <th>Imię i nazwisko</th>
              <th>Adres</th>
              <th>Telefon</th>
              <th>Pakiet</th>
              <th>Status</th>
              <th>Od</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td className="bold">{c.id}</td>
                <td className="bold">{c.name}</td>
                <td>{c.address}</td>
                <td>{c.phone}</td>
                <td>{c.package}</td>
                <td>
                  <span className={`admin-badge-status ${c.status === 'active' ? 'done' : 'new'}`}>
                    {c.status === 'active' ? '✅ Aktywny' : '❌ Nieaktywny'}
                  </span>
                </td>
                <td>{c.since}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
