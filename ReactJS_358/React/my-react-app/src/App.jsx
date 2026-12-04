import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import WelcomeComponent from './Practice/Components/welcome.jsx'
import Header from './Practice/Components/header.jsx'
import Content from './Practice/Components/content.jsx'
import Footer from './Practice/Components/footer.jsx'
import Student from './Practice/Components/student.jsx'
import Employee from  './Practice/Components/employee.jsx'
import UserProfile from './Practice/Props/UserProfile.jsx'
import Counter from './Practice/State/Counter.jsx'
import PasswordToggle from './Practice/State/PasswordToggle.jsx'
import User from './Practice/Props/User.jsx'
import ProductProp from './Practice/Props/ProductProp.jsx'
import EmployeePropj from './Practice/Props/EmployeePropj.jsx'
import StudentProp from './Practice/Props/StudentProp.jsx'
import BookProp from './Practice/Props/BookProp.jsx'
import ChangeNameState from './Practice/State/ChangeNameState.jsx'
import ToggleMessage from './Practice/State/ToggleMessage.jsx'
import ShowHideText from './Practice/State/ShowHideText.jsx'
import EmployeeDesignationState from './Practice/State/EmployeeDesignationState.jsx'
import FruitList from './Practice/ListAndKeys/FruitList.jsx'
import MovieList from './Practice/ListAndKeys/MovieList.jsx'
import EmployeeTable from './Practice/ListAndKeys/EmployeeTable.jsx'
import FilterProduct from './Practice/ListAndKeys/FilterProduct.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <FilterProduct/> */}
      {/* <MovieList/> */}
      <FruitList/>
      {/* <EmployeeDesignationState/> */}
      {/* <ShowHideText message="Learning React"/> */}
      {/* <ToggleMessage/> */}
      {/* <ChangeNameState name ={"Maara"}/> */}
      {/* <StudentProp name = "Maara" age = {26} city = "Madurai"/>
      <StudentProp name = "Daaea" age = {34} city = "Feee"/>
      <br></br>
      <BookProp bookName="Song of Fire and Ice" author="George R.R. Martin"
        price = {5000}/> */}
      
      {/* <EmployeePropj name="Maara" role="Software Developer"/>
      <EmployeePropj name="Faara" role="Software "/> */}
      {/* <UserProfile name="Maara" age={26} city="Madurai"/>
      <UserProfile name="Grey" age={23} city="Chennai"/>
      <UserProfile name="Green" age={12} city="Nigeria"/> */}
      {/* <Counter/> */}
      {/* <User name={"Maara"}/>
      <ProductProp name="Mobile" price={30000}/> */}
      {/* <EmployeePropj name="Maara" age={26} city="Madurai"/> */}
      {/* <Header/>
      <br></br>
      <br></br>
      <Student/>
      <br></br>
      <br></br> */}

      {/* <Employee/>
      <br></br>
      <Footer/> */}
      {/* <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section> */}
    </>
  )
}

export default App
