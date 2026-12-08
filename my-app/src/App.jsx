import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './components/Login.jsx'
import Product from './components/Product.jsx'
import ProductList from './components/ProductList.jsx'
import ProductOverview from './components/product-tabs/ProductOverview.jsx'
import ProductReviews from './components/product-tabs/ProductReviews.jsx'
import ProductSpecs from './components/product-tabs/ProductSpecs.jsx'
import Student from './components/Student.jsx'
import StudentList from './components/StudentList.jsx'
import Users from './components/Users.jsx'

const Home = () => (
  <section className="page">
    <h1>React Dashboard</h1>
    <p>Welcome! Explore client-side, dynamic, and nested routing in this application.</p>
  </section>
)

const About = () => (
  <section className="page">
    <h1>About</h1>
    <p>This app demonstrates client-side routing, dynamic parameters, nested sub-routes, and TanStack Query caching.</p>
  </section>
)

const App = () => (
  <BrowserRouter>
    <header className="site-header">
      <NavLink to="/" className="site-logo">
        <strong>React Dashboard</strong>
      </NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/students" end>Students</NavLink>
        <NavLink to="/users">Users (React Query)</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>
    </header>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Products Catalog */}
        <Route path="/products" element={<ProductList />} />

        {/* Nested Routing inside Parent Element <Product /> */}
        <Route path="/products/:id" element={<Product />}>
          <Route index element={<ProductOverview />} />
          <Route path="specs" element={<ProductSpecs />} />
          <Route path="reviews" element={<ProductReviews />} />
        </Route>

        {/* Alias for backward compatibility */}
        <Route path="/product/:id" element={<Product />}>
          <Route index element={<ProductOverview />} />
          <Route path="specs" element={<ProductSpecs />} />
          <Route path="reviews" element={<ProductReviews />} />
        </Route>

        {/* Student Dynamic Routes */}
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:id" element={<Student />} />
        <Route path="/student/:id" element={<Student />} />

        {/* Users page powered by TanStack Query */}
        <Route path="/users" element={<Users />} />

        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </main>
  </BrowserRouter>
)

export default App
