import React from 'react'
import { Link } from 'react-router-dom'

export const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
        <Link className="nav-link active" aria-current="page" to="/home">Home</Link>
        <Link className="nav-link active" to="/movies">Movies</Link>
        <Link className="nav-link active" to={"/shows/:name"}>Shows</Link>
        <Link className="nav-link active" to={"/teams"}>Teams</Link>
        <Link className='nav-link active' to={"/usestatedemo1"}>UseStateDemo1</Link>
        <Link className='nav-link active' to={"/usestatedemo2"}>UseStateDemo2</Link>
        <Link className='nav-link active' to={"/studentListUseState"}>studentListUseState</Link>
        <Link className='nav-link active' to={"/usesateip1"}>usesateip1</Link>
        <Link className='nav-link active' to={"/employees"}>Employees</Link>
        <Link className='nav-link active' to={"/table1"}>Table1</Link>
        <Link className='nav-link active' to={"/table2"}>Table2</Link>
        <Link className='nav-link active' to={"/studmanag"}>StdManag</Link>
        <Link className='nav-link active' to={"/grid"}>Grid</Link>
        <Link className='nav-link active' to={"/books"}>Books</Link>
        <Link className='nav-link active' to={"/addStud"}>Add-Student</Link>
        <Link className='nav-link active' to={"/formDemo1"}>Form-Demo-1</Link>
      </div>
    </div>
  </div>
</nav>
  )
}
