import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Header } from './components/Header'
import './App.css'
import { Footer } from './components/Footer'
import { Content } from './components/Content'
import { Match } from './components/Match'
import { Nvidia } from './components/Nvidia'
import { MapDemo1 } from './components/MapDemo1'
import { MapDemo2 } from './components/MapDemo2'
import { MapDemo3 } from './components/MapDemo3'
import { Route, Routes } from 'react-router-dom'
import { HotstarHome } from './components/hotstar/HotstarHome'
import { HotstarMovies } from './components/hotstar/HotstarMovies'
import { HotstarDashboard } from './components/hotstar/HotstarDashboard'
import { NavBar } from './components/NavBar'
import { Error404 } from './components/Error404'
import { Watch } from './components/hotstar/Watch'
import { HotstarShows } from './components/hotstar/HotstarShows'
import { Teams } from './components/Teams'
import { TeamDetails } from './components/TeamDetails'
import { UseStateDemo1 } from './components/UseStateDemo1'
import { UseStateDemo2 } from './components/UseStateDemo2'
import { StudentListUseState } from './components/StudentListUseState'
import { UseStateIP1 } from './components/UseStateIP1'
import { Employees } from './components/Employees'
import { Table1 } from './components/Table1'
import { Table2 } from './components/Table2'
import { StdMang } from './components/StdMang'
import { Grid } from './components/Grid'
import { Books } from './components/Books'
import { AddStudent } from './components/AddStudent'
import { FormDemo1 } from './components/FormDemo1'

function App() {

  return (
    <div>
      <NavBar></NavBar>
      <Routes>
        <Route path='/' element={<HotstarDashboard></HotstarDashboard>}></Route>
        <Route path='/home' element={<HotstarHome></HotstarHome>}></Route>
        <Route path='/movies' element={<HotstarMovies></HotstarMovies>}></Route>
        <Route path='/shows/:name' element={<HotstarShows></HotstarShows>}></Route>
        {/* <Route path='/*' element={<h1>Error 404</h1>}></Route> */}
        <Route path='/*' element={<Error404/>}></Route>
        <Route path='/watch/:name' element={<Watch></Watch>}></Route>
        <Route path='/teams' element={<Teams></Teams>}></Route>
        <Route path='/teamDetails/:id' element={<TeamDetails></TeamDetails>}></Route>
        <Route path='/usestatedemo1' element={<UseStateDemo1></UseStateDemo1>}></Route>
        <Route path='/usestatedemo2' element={<UseStateDemo2/>}></Route>
        <Route path='/studentListUseState' element={<StudentListUseState/>}></Route>
        <Route path='/usesateip1' element={<UseStateIP1/>}></Route>
        <Route path='/employees' element={<Employees></Employees>}></Route>
        <Route path='/table1' element={<Table1></Table1>}></Route>
        <Route path='/table2' element={<Table2/>}></Route>
        <Route path='/studmanag' element={<StdMang/>}></Route>
        <Route path='/grid' element={<Grid/>}></Route>
        <Route path='/books' element={<Books/>}></Route>
        <Route path='/addStud' element={<AddStudent/>}></Route>
        <Route path='/formDemo1' element={<FormDemo1/>}></Route>
      </Routes>
    </div>
  );
}

export default App;
