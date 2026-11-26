import './App.css'

function App() {
  return (
    <main className="profile-page">
      <article className="profile-card">
        <h2>User</h2>
        <dl>
          <div><dt>Name:</dt><dd>Leanna Graham</dd></div>
          <div><dt>Email:</dt><dd>Sincere@april.biz</dd></div>
          <div><dt>Phone:</dt><dd>1-770-736-8031 x56442</dd></div>
          <div><dt>Website:</dt><dd>hildegard.org</dd></div>
          <div><dt>Company:</dt><dd>Romaguera-Crona</dd></div>
        </dl>
      </article>

      <form className="register-card" onSubmit={(event) => event.preventDefault()}>
        <p className="eyebrow">GET STARTED</p>
        <h1>Create your account</h1>
        <p className="subtitle">Fill in your details to register.</p>

        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" placeholder="Enter your name Ex:Selvan" />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="selvan@gmail.com" />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter your password min 8 characters"
        />

        <button type="submit">Register</button>
      </form>

      <article className="student-card">
        <h2>Student</h2>
        <p>rs student folder</p>
        <p>hey how is it we are doing mem full stack intern</p>
        <p>I am Thamarai selvan and age is 21</p>
      </article>
    </main>
  )
}

export default App