
import { createBrowserRouter } from 'react-router-dom'
import Home from './../pages/Home';
import Blogs from './../pages/Blogs';
import About from './../pages/About';
import BlogDetails from './../pages/BlogDetails';
import NotFound from './../pages/NotFound';
import Layout from './../Layout';
export const routes = createBrowserRouter([
    {
        path: '/', element: <Layout></Layout>, children: [
            { path: '/home', element: <Home></Home> },
            { path: '/blogs', element: <Blogs></Blogs> },
            { path: '/about', element: <About></About> },
            { path: '/blogDetails', element: <BlogDetails></BlogDetails> },
            { path: '/*', element: <NotFound></NotFound> },

        ]
    },

])
