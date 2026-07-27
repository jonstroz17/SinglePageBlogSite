import { Route, Routes } from 'react-router';
import { LoginProvider } from './Components/Context/LoginContext/LoginProvider';
import CommonLayout from './Components/Layouts/CommonLayout';
import Homepage from './Components/Content/Homepage';
import BlogPost from './Components/Content/BlogPost/BlogPost';
import IndividualPost from './Components/Content/BlogPost/IndividualPost';
import Contact from './Components/Content/Contact';
import './App.css';

function App() {
    return (
    <LoginProvider>
        <Routes>
            <Route element={<CommonLayout />}>
                <Route path='/' element={<Homepage />} />
                <Route path='/posts' element={<BlogPost />} />
                <Route path='/posts/:id' element={<IndividualPost />} />
                <Route path='/contact' element={<Contact />} />
            </Route>
        </Routes>
    </LoginProvider>
  )
}

export default App;
