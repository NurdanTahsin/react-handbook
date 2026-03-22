import axios from 'axios'
import { useState, useEffect } from 'react'
import './styles.css'

// Axios - HTTP İstekleri ve API İletişimi

const BASE_URL = "http://localhost:3001"

// Örnek 1: GET Request - Tüm Kullanıcıları Getir
function Example1() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const getAllUsers = async () => {
        setLoading(true)
        setError('')
        try {
            const response = await axios.get(`${BASE_URL}/users`)
            console.log('✅ Users fetched:', response.data)
            setUsers(response.data)
        } catch (err) {
            setError('❌ Veri çekilemedi! JSON Server çalışıyor mu?')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getAllUsers()
    }, [])

    return (
        <div className="example-box">
            <h3>📌 Örnek 1: GET Request - Tüm Kullanıcıları Getir</h3>

            <button className="btn-primary" onClick={getAllUsers}>
                🔄 Yenile
            </button>

            {loading && <p className="loading">Yükleniyor...</p>}
            {error && <p className="error">{error}</p>}

            {users.length > 0 && (
                <div className="users-list">
                    <h4>👥 Kullanıcılar ({users.length}):</h4>
                    {users.map(user => (
                        <div key={user.id} className="user-item">
                            <div className="user-info">
                                <strong>#{user.id}</strong> - {user.username}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="code-explanation">
                <h4>📝 Kod:</h4>
                <pre className="code-block">
                    {`const response = await axios.get(\`\${BASE_URL}/users\`)
setUsers(response.data)`}
                </pre>
            </div>

            <p className="note">
                💡 JSON Server'ı başlat: <code>npx json-server --watch db.json --port 4000</code>
            </p>
        </div>
    )
}

// Örnek 2: POST Request - Yeni Kullanıcı Ekle
function Example2() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [createdId, setCreatedId] = useState(null)

    const createUser = async () => {
        if (!username || !password) {
            setMessage('❌ Tüm alanları doldur!')
            return
        }

        try {
            const newUser = {
                username: username,
                password: password
            }
            const response = await axios.post(`${BASE_URL}/users`, newUser)
            console.log('✅ User created:', response.data)
            setCreatedId(response.data.id)
            setMessage(`✅ Kullanıcı oluşturuldu!`)
            setUsername('')
            setPassword('')
        } catch (err) {
            setMessage('❌ Kullanıcı oluşturulamadı!')
            console.error(err)
        }
    }

    return (
        <div className="example-box">
            <h3>📌 Örnek 2: POST Request - Yeni Kullanıcı Ekle</h3>

            <div className="form-group">
                <label>Kullanıcı Adı:</label>
                <input
                    type="text"
                    className="input-field"
                    placeholder="Kullanıcı adı"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Şifre:</label>
                <input
                    type="password"
                    className="input-field"
                    placeholder="Şifre"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button className="btn-success" onClick={createUser}>
                ➕ Kullanıcı Oluştur
            </button>

            {message && <p className="note">{message}</p>}

            {createdId && (
                <div className="created-id-box">
                    <span>✅ Oluşturuldu - ID:</span>
                    <div className="id-display">{createdId}</div>
                    <span style={{ fontSize: '0.85em', opacity: 0.8 }}>
                        (Örnek 3'te kullan)
                    </span>
                </div>
            )}

            <div className="code-explanation">
                <h4>📝 Kod:</h4>
                <pre className="code-block">
                    {`const newUser = { username, password }
const response = await axios.post(\`\${BASE_URL}/users\`, newUser)
console.log(response.data)`}
                </pre>
            </div>

            <p className="note">💡 POST ile yeni veri oluşturulur. Body'de JSON gönderilir.</p>
        </div>
    )
}

// Örnek 3: PUT & DELETE - Güncelle ve Sil
function Example3() {
    const [userId, setUserId] = useState('')
    const [newUsername, setNewUsername] = useState('')
    const [message, setMessage] = useState('')

    const updateUser = async () => {
        if (!userId || !newUsername) {
            setMessage('❌ Tüm alanları doldur!')
            return
        }

        try {
            const updatedData = { username: newUsername }
            const response = await axios.put(`${BASE_URL}/users/${userId}`, updatedData)
            console.log('✅ User updated:', response.data)
            setMessage(`✅ Kullanıcı #${userId} güncellendi!`)
        } catch (err) {
            setMessage('❌ Kullanıcı bulunamadı veya güncellenemedi!')
            console.error(err)
        }
    }

    const deleteUser = async () => {
        if (!userId) {
            setMessage('❌ Kullanıcı ID gir!')
            return
        }

        try {
            await axios.delete(`${BASE_URL}/users/${userId}`)
            console.log('✅ User deleted')
            setMessage(`✅ Kullanıcı #${userId} silindi!`)
            setUserId('')
            setNewUsername('')
        } catch (err) {
            setMessage('❌ Kullanıcı silinemedi!')
            console.error(err)
        }
    }

    return (
        <div className="example-box">
            <h3>📌 Örnek 3: PUT & DELETE - Güncelle ve Sil</h3>

            <div className="form-group">
                <label>Kullanıcı ID:</label>
                <input
                    type="text"
                    className="input-field"
                    placeholder="Örn: 1, 2, 12"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Yeni Kullanıcı Adı:</label>
                <input
                    type="text"
                    className="input-field"
                    placeholder="Yeni isim"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                />
            </div>

            <div className="controls-group">
                <button className="btn-warning" onClick={updateUser}>
                    ✏️ Güncelle (PUT)
                </button>
                <button className="btn-danger" onClick={deleteUser}>
                    🗑️ Sil (DELETE)
                </button>
            </div>

            {message && <p className="note">{message}</p>}

            <div className="code-explanation">
                <h4>📝 Kod:</h4>
                <pre className="code-block">
                    {`// PUT (Güncelle)
await axios.put(\`\${BASE_URL}/users/\${id}\`, updatedData)

// DELETE (Sil)
await axios.delete(\`\${BASE_URL}/users/\${id}\`)`}
                </pre>
            </div>

            <p className="note">💡 PUT ile veri güncellenir, DELETE ile silinir.</p>
        </div>
    )
}

// Örnek 4: Axios Interceptors ve Config
function Example4() {
    const [response, setResponse] = useState(null)

    // Axios instance oluştur
    const api = axios.create({
        baseURL: BASE_URL,
        timeout: 5000,
        headers: {
            'Content-Type': 'application/json',
            'Custom-Header': 'MyValue'
        }
    })

    // Request interceptor
    api.interceptors.request.use(
        config => {
            console.log('🚀 Request gönderiliyor:', config.url)
            return config
        },
        error => {
            console.error('❌ Request hatası:', error)
            return Promise.reject(error)
        }
    )

    // Response interceptor
    api.interceptors.response.use(
        response => {
            console.log('✅ Response geldi:', response.data)
            return response
        },
        error => {
            console.error('❌ Response hatası:', error)
            return Promise.reject(error)
        }
    )

    const testInterceptor = async () => {
        try {
            const res = await api.get('/users')
            setResponse(JSON.stringify(res.data, null, 2))
        } catch (err) {
            setResponse('Hata oluştu!')
        }
    }

    return (
        <div className="example-box">
            <h3>📌 Örnek 4: Axios Instance ve Interceptors</h3>

            <button className="btn-info" onClick={testInterceptor}>
                🔌 Interceptor Test Et
            </button>

            {response && (
                <div className="code-explanation">
                    <h4>📦 Response:</h4>
                    <pre className="code-block">{response}</pre>
                </div>
            )}

            <div className="code-explanation">
                <h4>📝 Kod:</h4>
                <pre className="code-block">
                    {`const api = axios.create({
    baseURL: BASE_URL,
    timeout: 5000
})

api.interceptors.request.use(config => {
    console.log('Request:', config.url)
    return config
})`}
                </pre>
            </div>

            <p className="note">
                💡 Interceptor'lar her request/response'u yakalar.
                Token eklemek, loading yönetimi için idealdir.
            </p>
        </div>
    )
}

// Ana Component
function Index() {
    return (
        <div className="axios-container">
            <h2>🌐 Axios - HTTP İstekleri</h2>
            <p>Axios ile API'lere istek gönderme, veri çekme ve CRUD işlemleri</p>

            <div className="examples-grid">
                <Example1 />
                <Example2 />
                <Example3 />
                <Example4 />
            </div>
        </div>
    )
}

export default Index