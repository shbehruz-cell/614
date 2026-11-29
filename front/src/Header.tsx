function Header() {
    return <div style={{width: "1376px", height: "76px", marginTop: "20px", marginLeft: "32px", borderRadius: "16px", border: "1px solid rgba(39, 43, 48, 1)", backgroundColor: "rgba(26, 29, 31, 1)", boxSizing: "border-box", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#FCFCFC"}}>

        <div style={{display: "flex", alignItems: "center", gap: "20px"}}>
            <a href="#" style={{display: "flex", alignItems: "center", textDecoration: "none"}}>
                <img src="/logo.svg" alt="UzChess" style={{width: "118px", height: "32px"}}/>
            </a>

            <div style={{width: "1px", height: "28px", backgroundColor: "rgba(39, 43, 48, 1)"}}></div>

            <div style={{display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 500, color: "#EFEFEF", cursor: "pointer"}}>
                <span>O‘zbekcha</span>
                <img src="/down-arrow.svg" alt="arrow" style={{width: "16px", height: "16px"}}/>
            </div>
        </div>

        <div style={{display: "flex", alignItems: "center", gap: "36px", height: "100%"}}>
            <a href="#" style={{textDecoration: "none", color: "#9A9FA5", fontSize: "15px", fontWeight: 500}}>Asosiy</a>
            <a href="#" style={{textDecoration: "none", color: "#9A9FA5", fontSize: "15px", fontWeight: 500}}>Yangiliklar</a>
            <a href="#" style={{textDecoration: "none", color: "#FCFCFC", fontSize: "15px", fontWeight: 500, height: "100%", display: "flex", alignItems: "center", borderBottom: "3px solid #1C92E0", boxSizing: "border-box"}}>O‘rganish</a>
            <a href="#" style={{textDecoration: "none", color: "#9A9FA5", fontSize: "15px", fontWeight: 500}}>Kutubxona</a>
            <a href="#" style={{textDecoration: "none", color: "#9A9FA5", fontSize: "15px", fontWeight: 500}}>Bog‘lanish</a>
        </div>

        <div style={{display: "flex", alignItems: "center", gap: "20px"}}>
            <div style={{display: "flex", alignItems: "center", gap: "20px"}}>
                <button style={{background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center"}}>
                    <img src="/search.svg" alt="search" style={{width: "22px", height: "22px"}}/>
                </button>

                <button style={{background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center"}}>
                    <img src="/header-cart.svg" alt="cart" style={{width: "22px", height: "22px"}}/>
                </button>

                <button style={{background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center"}}>
                    <img src="/notification.svg" alt="notification" style={{width: "22px", height: "22px"}}/>
                </button>
            </div>

            <div style={{width: "1px", height: "28px", backgroundColor: "rgba(39, 43, 48, 1)"}}></div>

            <div style={{display: "flex", alignItems: "center", gap: "12px", cursor: "pointer"}}>
                <span style={{fontSize: "15px", fontWeight: 500, color: "#EFEFEF"}}>Jasurbek Pulatov</span>
                <div style={{width: "36px", height: "36px", borderRadius: "50%", overflow: "hidden", backgroundColor: "#FF6B00", display: "flex", alignItems: "center", justifyContent: "center"}}>
                    <img src="/profile.png" alt="Jasurbek Pulatov" style={{width: "100%", height: "100%", objectFit: "cover"}}/>
                </div>
            </div>
        </div>

    </div>
}

export default Header;
