import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

// Koleksi data inventaris laboratorium
let inventaris = [
  { id: 1, nama: 'Komputer PC Lab 1', kategori: 'Komputer', jumlah: 25, kondisi: 'Baik' },
  { id: 2, nama: 'Proyektor Epson EB-X500', kategori: 'Proyektor', jumlah: 4, kondisi: 'Baik' },
  { id: 3, nama: 'Switch Cisco Catalyst 24-Port', kategori: 'Switch', jumlah: 3, kondisi: 'Baik' },
  { id: 4, nama: 'Router MikroTik RB4011', kategori: 'Router', jumlah: 2, kondisi: 'Baik' }
]

// 1. GET /api/inventaris (Daftar semua barang)
app.get('/api/inventaris', (c) => {
  return c.json({
    status: 'success',
    total: inventaris.length,
    data: inventaris
  })
})

// 2. GET /api/inventaris/:id (Detail satu barang)
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  const item = inventaris.find((barang) => barang.id === id)

  if (!item) {
    return c.json({ status: 'error', message: 'Barang tidak ditemukan' }, 404)
  }

  return c.json({
    status: 'success',
    data: item
  })
})

// 3. POST /api/inventaris (Tambah barang baru)
app.post('/api/inventaris', async (c) => {
  const body = await c.req.json()

  if (!body.nama || !body.kategori) {
    return c.json({ status: 'error', message: 'Nama dan kategori wajib diisi' }, 400)
  }

  const newItem = {
    id: inventaris.length > 0 ? inventaris[inventaris.length - 1].id + 1 : 1,
    nama: body.nama,
    kategori: body.kategori,
    jumlah: body.jumlah || 1,
    kondisi: body.kondisi || 'Baik'
  }

  inventaris.push(newItem)

  return c.json({
    status: 'success',
    message: 'Barang berhasil ditambahkan',
    data: newItem
  }, 201)
})

const port = 3000
console.log(`Server berjalan di http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})