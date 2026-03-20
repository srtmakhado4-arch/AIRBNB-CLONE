function HeroBanner() {

  return (
    <div style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80')",
      height: "400px",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white"
    }}>

      <div style={{textAlign:"center",background:"rgba(0,0,0,0.4)",padding:"20px",borderRadius:"10px"}}>

        <h1 style={{fontSize:"40px"}}>Not sure where to go?</h1>

        <p>Find the perfect place to stay</p>

        <button style={{
          marginTop:"10px",
          padding:"12px 20px",
          border:"none",
          borderRadius:"25px",
          background:"#ff385c",
          color:"white",
          cursor:"pointer"
        }}>
          I'm flexible
        </button>

      </div>

    </div>
  )

}

export default HeroBanner