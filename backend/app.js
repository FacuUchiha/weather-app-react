

app.get("/api/weather", async (req, res) => {
  const city = req.query.city;

  try {
    const response = await fetch(`https://weather.visualcrossing.com/.../${city}?key=${process.env.WEATHER_API_KEY}`);
    
    if (!response.ok) {
      throw new Error("Error en la respuesta del servidor externo");
    }

    const data = await response.json();
    console.log(data)
    res.json(data);

  } catch (error) {
    console.error("Error al obtener el clima:", error.message);
    res.status(500).json({ error: error.message });
  }
});