const Login = () => (
  <section className="page login-page">
    <h1>Login</h1>
    <form onSubmit={(event) => event.preventDefault()}>
      <label>
        Email
        <input type="email" name="email" required />
      </label>
      <label>
        Password
        <input type="password" name="password" required />
      </label>
      <button type="submit">Login</button>
    </form>
  </section>
)

export default Login
