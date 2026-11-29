import axios from 'axios'
import BookItem from "./BookItem.tsx";
import {useEffect, useState} from "react";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import PageTitle from "./PageTitle.tsx";
import Filter from "./Filter.tsx";
import SearchBar from "./SearchBar.tsx";
import Banner from "./Banner.tsx";
import Banner2 from "./Banner2.tsx";

const axiosClient = axios.create({
    baseURL: "http://localhost:3001/api/v1",
})

export default function App() {

    const demoBooks = [
        {
            id: 1,
            title: "Bobbi Fisher shaxmatni o'ynashni o'rgataning",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRWzxp5dp1XizHqevcZnb1x1IPpNPrNYN4k14ut91gV5ML_7A5oU4U9EY&s=10",
            langCode: "РУ",
            rating: 3.5,
            price: 205000,
            newPrice: 155000,
            level: "Boshlang'ich",
            category: "Tarix",
            author: "Robert Fisher"
        },
        {
            id: 2,
            title: "Mening tizimim",
            image: "https://unsplash.com",
            langCode: "O'z",
            rating: 3.5,
            price: 0,
            newPrice: null,
            level: "Havaskor",
            category: "Matematika",
            author: "Andre Miladze"
        }
    ];



    const [size, setSize] = useState(5);
    const [search, setSearch] = useState("");

    const [languageId, setLanguageId] = useState("");
    const [levelId, setLevelId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [rating, setRating] = useState(0);

    const [languages, setLanguages] = useState<any[]>([]);
    const [levels, setLevels] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);

    const [data, setData] = useState<any>({
        books: [],
        total: 0,
    });

    useEffect(() => {
        Promise.all([
            axiosClient.get("/languages"),
            axiosClient.get("/levels"),
            axiosClient.get("/categories"),
        ]).then(([langRes, levelRes, catRes]) => {
            setLanguages(langRes.data.data || langRes.data);
            setLevels(levelRes.data.data || levelRes.data);
            setCategories(catRes.data.data || catRes.data);
        });
    }, []);

    async function getAllBooks() {
        const params = new URLSearchParams({
            page: "1",
            limit: String(size),
        });

        if (search) params.set("search", search);
        if (languageId) params.set("languageId", languageId);
        if (levelId) params.set("levelId", levelId);
        if (categoryId) params.set("categoryId", categoryId);
        if (rating > 0) params.set("rating", String(rating));

        const response = await axiosClient.get(`/books?` + params.toString());
        setData(response.data.data);
    }

    useEffect(() => {
        getAllBooks();
    }, [size, search, languageId, levelId, categoryId, rating]);

    return (
        <div className="min-h-screen bg-[#111315] flex flex-col">
            <Header/>

            <main className="w-full max-w-[1440px] mx-auto px-8 pb-16 flex-1 flex flex-row items-start gap-6">
                <div className="mt-5 w-[326px] shrink-0 flex flex-col gap-6">
                    <PageTitle/>
                    <Filter/>
                </div>

                <div className="mt-5 w-[676px] shrink-0 flex flex-col items-center gap-6">
                    <SearchBar search={search} setSearch={setSearch}/>
                    {data.books.map((book) => (
                        <BookItem
                            key={book.id}
                            title={book.title}
                            image={book.imageUrl}
                            langCode={book.language.code}
                            rating={book.rating}
                            price={book.price}
                            newPrice={book.newPrice}
                            level={book.level.name}
                            category={book.category.name}
                            author={book.author.fullName}
                        />
                    ))}
                    <button
                        className="rounded-lg border border-[#F7F9FA]/16 bg-[#FFFFFF1A] px-[34px] py-2.5 text-[16px] font-medium text-white cursor-pointer"
                        onClick={() => setSize(size + 5)}
                    >
                        Ko‘proq
                    </button>
                </div>

                <div className="mt-5 w-[326px] shrink-0 flex flex-col gap-6">
                    <Banner/>
                    <Banner2/>
                </div>
            </main>

            <Footer/>
        </div>
    );
}
