import { createContext, useState } from "react";
import { baseURL } from "../baseURL";

//Context Creation
export const AppContext = createContext();

//Context Provider
export default function AppContextProvider({children}){
    const [loading,setLoading] = useState(false);
    const [blogs,setTotalBlogs] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(null);

    async function fetchData (page = 1) {
        setLoading(true);
        let url = `${baseURL}?page=${page}`;
        try
        {
        let response = await fetch(url);
        let data = await response.json();
        setCurrentPage(data.page);
        setTotalBlogs(data.posts);
        setTotalPages(data.totalPages);
        }
        catch(error)
        {
            console.log("Error");
            setCurrentPage(1);
            setTotalBlogs([]);
            setTotalPages(null)
        }
        setLoading(false);
    }

    function handlePageChange(page)
    {
        setCurrentPage(page);
        fetchData(page);
    }

    const data = {
        loading,
        setLoading,
        blogs,
        setTotalBlogs,
        currentPage,
        setCurrentPage,
        totalPages,
        setTotalPages,
        fetchData,
        handlePageChange
    }

    return <AppContext.Provider value={data}>
        {children}
        </AppContext.Provider>;
}