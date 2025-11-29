const url = "https://api.themoviedb.org/3/movie/840326";
// axios
//   .get(url)
//   .then((res) => {
//     console.log(res.data);
//     const result = res.data.map((user) => {
//       return { id: user.id, name: user.name, company: user.company.name };
//     });
//     console.log(result);
//   })
//   .catch((err) => console.log(err));

//"https://api.themoviedb.org/3/movie/now_playing"

const img = document.querySelector("#imgMovie");
const divTitle = document.querySelector("#divTitle");
const dtMovie = document.querySelector("#dtMovie");

axios
  .get(url, {
    headers: {
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzM2FiNWQ2NTExOGExMjJjNDdmY2RjYzAwMjMxYTdiMyIsIm5iZiI6MTU1MTg0MTkyMi42MTUsInN1YiI6IjVjN2YzYTgyMGUwYTI2NDMxNDViYTk1ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Z8gQNL68Pbev7nDf1Wql8B6cokluBd6AlZMAxJYCWmg",
    },
  })
  .then((res) => {
    console.log(res);

    const title = res.data.title;
    const imgUrl = res.data.poster_path;
    const overview = res.data.overview;

    img.setAttribute("src", `https://image.tmdb.org/t/p/original/${imgUrl}`);
    divTitle.textContent = title.toUpperCase();
    dtMovie.textContent = overview;
    console.log(title, imgUrl, "aaa");
  })
  .catch((err) => console.log(err));
