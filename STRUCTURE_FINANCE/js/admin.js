document.addEventListener("DOMContentLoaded", function () {
  const defaultTickets = [
    {
      id: "VE-1001",
      customer: "Nguyễn Văn A",
      movie: "Dune: Part Two",
      showtime: "10:00, 15/10/2023",
      seats: ["F12", "F13"],
      total: 180000,
      status: "paid",
    },
    {
      id: "VE-1002",
      customer: "Trần Thị B",
      movie: "Mai",
      showtime: "13:30, 15/10/2023",
      seats: ["G5"],
      total: 90000,
      status: "pending",
    },
    {
      id: "VE-1003",
      customer: "Lê Văn C",
      movie: "Oppenheimer",
      showtime: "19:00, 16/10/2023",
      seats: ["H7", "H8"],
      total: 180000,
      status: "paid",
    },
    {
      id: "VE-1004",
      customer: "Phạm Thị D",
      movie: "Barbie",
      showtime: "21:00, 16/10/2023",
      seats: ["K10"],
      total: 90000,
      status: "pending",
    },
    {
      id: "VE-1005",
      customer: "Hoàng Văn E",
      movie: "Spider-Man: No Way Home",
      showtime: "17:30, 17/10/2023",
      seats: ["C3", "C4", "C5"],
      total: 270000,
      status: "cancelled",
    },
    {
      id: "VE-1006",
      customer: "Đỗ Thị F",
      movie: "The Batman",
      showtime: "20:00, 17/10/2023",
      seats: ["A1"],
      total: 90000,
      status: "paid",
    },
    {
      id: "VE-1007",
      customer: "Ngô Văn G",
      movie: "Avatar: The Way of Water",
      showtime: "14:00, 18/10/2023",
      seats: ["E6", "E7"],
      total: 180000,
      status: "pending",
    },
    {
      id: "VE-1008",
      customer: "Bùi Thị H",
      movie: "Fast & Furious 9",
      showtime: "16:30, 18/10/2023",
      seats: ["J2"],
      total: 90000,
      status: "cancelled",
    },
    {
      id: "VE-1009",
      customer: "Nguyễn Văn I",
      movie: "Inside Out 2",
      showtime: "09:00, 19/10/2023",
      seats: ["B8", "B9"],
      total: 180000,
      status: "paid",
    },
    {
      id: "VE-1010",
      customer: "Trần Thị K",
      movie: "Elemental",
      showtime: "11:00, 19/10/2023",
      seats: ["D4"],
      total: 90000,
      status: "pending",
    },
    {
      id: "VE-1014",
      customer: "Đỗ Thị F",
      movie: "The Batman",
      showtime: "20:00, 17/10/2023",
      seats: ["A1"],
      total: 290000,
      status: "paid",
    },
    {
      id: "VE-1011",
      customer: "Đỗ Thị F",
      movie: "The Batman",
      showtime: "20:00, 17/10/2023",
      seats: ["A1"],
      total: 90000,
      status: "paid",
    },
    {
      id: "VE-1012",
      customer: "Đỗ Thị F",
      movie: "The Batman",
      showtime: "20:00, 17/10/2023",
      seats: ["A1"],
      total: 90000,
      status: "paid",
    },
    {
      id: "VE-1013",
      customer: "Đỗ Thị F",
      movie: "The Batman",
      showtime: "20:00, 17/10/2023",
      seats: ["A1"],
      total: 90000,
      status: "paid",
    },
  ];

  const defaultMovies = [
    {
      id: 1,
      titleVi: "Dune: Hành Tinh Cát",
      genres: "Hành động, Viễn tưởng",
      duration: 166,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
      description: "Câu chuyện về Paul Atreides và hành trình định mệnh.",
      ticketPrice: 95000,
      status: "dangchieu",
      releaseDate: "2024-03-01",
    },
    {
      id: 2,
      titleVi: "Kung Fu Panda 4",
      genres: "Hoạt hình, Hài",
      duration: 94,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
      description: "Po tiếp tục hành trình trở thành chiến binh rồng.",
      ticketPrice: 80000,
      status: "sapchieu",
      releaseDate: "2024-03-01",
    },
    {
      id: 3,
      titleVi: "Godzilla x Kong",
      genres: "Hành động",
      duration: 115,
      posterUrl:
        "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/261/2024/03/04163144/tMefBSflR6PGQLv7WvFPpKLZkyk-scaled.jpg",
      description: "Cuộc chiến quái vật.",
      ticketPrice: 85000,
      status: "ngungchieu",
      releaseDate: "2024-03-01",
    },
    {
      id: 4,
      titleVi: "Exhuma",
      genres: "Kinh dị",
      duration: 134,
      posterUrl:
        "https://i0.wp.com/tkdlifemagazine.com/wp-content/uploads/2024/03/Exhuma-Poster-WellGoUSA-2764x4096-1.jpg?resize=920%2C666&ssl=1",
      description: "Ngôi mộ bị nguyền rủa.",
      ticketPrice: 90000,
      status: "dangchieu",
      releaseDate: "2024-03-10",
    },
    {
      id: 5,
      titleVi: "Avatar: Dòng Nước",
      genres: "Phiêu lưu, Viễn tưởng",
      duration: 142,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
      description: "Jake Sully và Neytiri bảo vệ gia đình trước hiểm nguy mới.",
      ticketPrice: 100000,
      status: "sapchieu",
      releaseDate: "2024-04-01",
    },
    {
      id: 7,
      titleVi: "John Wick 4",
      genres: "Hành động, Tội phạm",
      duration: 169,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
      description: "John Wick đối mặt với kẻ thù mạnh nhất từ trước đến nay.",
      ticketPrice: 95000,
      status: "ngungchieu",
      releaseDate: "2024-02-20",
    },
    {
      id: 8,
      titleVi: "The Marvels",
      genres: "Hành động, Viễn tưởng",
      duration: 105,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/3m1Yv6yJXcJvH0o3Gk3k6yYqF8k.jpg",
      description: "Ba nữ anh hùng hợp lực chống lại mối đe dọa vũ trụ.",
      ticketPrice: 95000,
      status: "dangchieu",
      releaseDate: "2024-05-01",
    },
    {
      id: 9,
      titleVi: "Inside Out 2",
      genres: "Hoạt hình, Gia đình",
      duration: 100,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/2vFuG6bWGyQUzYS9d69E5l85tiE.jpg",
      description: "Riley bước vào tuổi thiếu niên với nhiều cảm xúc mới.",
      ticketPrice: 85000,
      status: "sapchieu",
      releaseDate: "2024-06-15",
    },
    {
      id: 10,
      titleVi: "Mission: Impossible – Dead Reckoning",
      genres: "Hành động, Gián điệp",
      duration: 163,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
      description: "Ethan Hunt đối mặt với nhiệm vụ nguy hiểm nhất.",
      ticketPrice: 95000,
      status: "ngungchieu",
      releaseDate: "2024-02-01",
    },
    {
      id: 11,
      titleVi: "Elemental",
      genres: "Hoạt hình, Lãng mạn",
      duration: 102,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/6oH378KUfCEitzJkm07r97L0RsT.jpg",
      description: "Câu chuyện tình yêu giữa lửa và nước.",
      ticketPrice: 80000,
      status: "dangchieu",
      releaseDate: "2024-07-01",
    },
    {
      id: 12,
      titleVi: "Napoleon",
      genres: "Lịch sử, Chính kịch",
      duration: 158,
      posterUrl:
        "https://image.tmdb.org/t/p/w500/1k0Z0qZ0qZ0qZ0qZ0qZ0qZ0qZ0q.jpg",
      description: "Cuộc đời và sự nghiệp của hoàng đế Napoleon Bonaparte.",
      ticketPrice: 100000,
      status: "sapchieu",
      releaseDate: "2024-08-20",
    },
  ];

  let tickets = JSON.parse(localStorage.getItem("tickets")) || defaultTickets;
  let movies = JSON.parse(localStorage.getItem("movies")) || defaultMovies;

  let filteredTickets = [...tickets];
  let filteredMovies = [...movies];

  let mode = "ticket";
  let currentEditId = null;
  let currentPage = 1;
  const pageSize = 5;
  let currentStatus = "all";

  const tbody = document.querySelector(".ticket-table tbody");
  const theadTr = document.getElementById("thead-tr");
  const searchInput = document.getElementById("searchInput");

  const tabTicket = document.getElementById("tabTicket");
  const tabMovie = document.getElementById("tabMovie");

  const ticketForm = document.getElementById("ticketForm");
  const movieForm = document.getElementById("movieForm");

  // const status = document.getElementById("ticketStatus").value;
  // const posterUrl = document.getElementById("posterUrl").value;

  // lưu lên local
  function saveData() {
    localStorage.setItem("tickets", JSON.stringify(tickets));
    localStorage.setItem("movies", JSON.stringify(movies));
  }
  // saveData();

  // format
  function formatMoney(n) {
    return n.toLocaleString() + "đ";
  }

  function formatStatus(s) {
    return (
      {
        pending: "Chờ xử lý",
        paid: "Đã thanh toán",
        cancelled: "Đã hủy",
        dangchieu: "Đang chiếu",
        sapchieu: "Sắp chiếu",
        ngungchieu: "Ngừng chiếu",
      }[s] || s
    );
  }

  // đổi tab vé/phim
  tabTicket.onclick = () => {
    mode = "ticket";
    searchInput.value = "";
    applyFilter();

    ticketStats.style.display = "flex";
    filterStatus.style.display = "none";
  };

  tabMovie.onclick = () => {
    mode = "movie";
    searchInput.value = "";
    applyFilter();

    ticketStats.style.display = "none";
    filterStatus.style.display = "flex";
  };

  // render tiêu đề table
  function render() {
    tbody.innerHTML = "";

    if (mode === "ticket") {
      theadTr.innerHTML = `
        <th>Mã vé</th>
        <th>Khách</th>
        <th>Phim</th>
        <th>Suất</th>
        <th>Ghế</th>
        <th>Tiền</th>
        <th>Trạng thái</th>
        <th>Action</th>
      `;
      renderTickets();
      renderStats();
      renderPagination(filteredTickets.length);
      updatePaginationInfo(filteredTickets.length);
    } else {
      theadTr.innerHTML = `
        <th>Ảnh</th>
        <th>Tên</th>
        <th>Thể loại</th>
        <th>Thời lượng</th>
        <th>Ngày</th>
        <th>Trạng thái</th>
        <th>Action</th>
      `;
      renderMovies();
      renderPagination(filteredMovies.length);
      updatePaginationInfo(filteredMovies.length);
    }
  }
  // rendeer vé
  function renderTickets() {
    const start = (currentPage - 1) * pageSize;
    const data = filteredTickets.slice(start, start + pageSize);

    data.forEach((t) => {
      tbody.innerHTML += `
        <tr>
          <td>${t.id}</td>
          <td>${t.customer}</td>
          <td>${t.movie}</td>
          <td>${t.showtime}</td>
          <td>${t.seats.join(", ")}</td>
          <td>${formatMoney(t.total)}</td>
          <td>${formatStatus(t.status)}</td>
          <td>
            <button onclick="editTicket('${t.id}')">Sửa</button>
            <button onclick="deleteTicket('${t.id}')">Xóa</button>
          </td>
        </tr>
      `;
    });
  }
  // render phim
  function renderMovies() {
    const start = (currentPage - 1) * pageSize;
    const data = filteredMovies.slice(start, start + pageSize);

    data.forEach((m) => {
      tbody.innerHTML += `
        <tr>
          <td><img src="${m.posterUrl}" width="50" alt="poster phim"/></td>
          <td>${m.titleVi}</td>
          <td>${m.genres}</td>
          <td>${m.duration} phút</td>
          <td>${m.releaseDate}</td>
          <td>${formatStatus(m.status)}</td>
          <td>
            <button onclick="editMovie(${m.id})">Sửa</button>
            <button onclick="deleteMovie(${m.id})">Xóa</button>
          </td>
        </tr>
      `;
    });
  }

  // phân trang
  function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / pageSize);
    const container = document.querySelector(".pagination-btns");

    container.innerHTML = "";

    // trang trước
    const prevBtn = document.createElement("button");
    prevBtn.textContent = "Trước";
    prevBtn.disabled = currentPage <= 1;

    prevBtn.onclick = () => {
      if (currentPage > 1) {
        currentPage--;
        render();
      }
    };

    container.appendChild(prevBtn);

    // số trang
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement("button");
      btn.textContent = i;

      if (i === currentPage) {
        btn.classList.add("active");
      }

      btn.onclick = () => {
        currentPage = i;
        render();
      };

      container.appendChild(btn);
    }

    // trang sau
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Sau";
    nextBtn.disabled = currentPage >= totalPages;

    nextBtn.onclick = () => {
      if (currentPage < totalPages) {
        currentPage++;
        render();
      }
    };

    container.appendChild(nextBtn);
  }

  window.goPage = (p) => {
    currentPage = p;
    render();
  };
  // hiển thị phân trang
  function updatePaginationInfo(totalItems) {
    const first = (currentPage - 1) * pageSize + 1;
    const last = Math.min(currentPage * pageSize, totalItems);

    document.querySelector(".first-in-page").textContent = totalItems
      ? first
      : 0;

    document.querySelector(".last-in-page").textContent = totalItems ? last : 0;

    document.querySelector(".total-render").textContent = totalItems;
  }

  // xóa
  window.deleteTicket = (id) => {
    Swal.fire({
      title: "Xóa vé?",
      icon: "warning",
      showCancelButton: true,
    }).then((res) => {
      if (res.isConfirmed) {
        tickets = tickets.filter((t) => t.id !== id);
        applyFilter();
        saveData();
      }
    });
  };

  window.deleteMovie = (id) => {
    movies = movies.filter((m) => m.id !== id);
    applyFilter();
    saveData();
  };

  // sửa
  window.editTicket = (id) => {
    const t = tickets.find((x) => x.id === id);

    customerInput.value = t.customer;
    movieSelect.value = t.movie;
    showtimeInput.value = t.showtime;
    seatsInput.value = t.seats.join(", ");

    currentEditId = id;
    openTicketModal();
  };

  window.editMovie = (id) => {
    const m = movies.find((x) => x.id === id);

    title.value = m.titleVi;
    genre.value = m.genres;
    duration.value = m.duration;
    releaseDate.value = m.releaseDate;
    ticketPrice.value = m.ticketPrice;
    description.value = m.description;

    currentEditId = id;
    openMovieModal();
  };

  // modal
  window.openModalByMode = () => {
    mode === "ticket" ? openTicketModal() : openMovieModal();
  };
  window.openTicketModal = () => {
    if (!currentEditId) ticketForm.reset();
    loadMovieOptions();
    ticketModal.style.display = "flex";
  };
  window.openMovieModal = () => {
    if (!currentEditId) movieForm.reset();
    movieModal.style.display = "flex";
  };

  window.closeTicketModal = () => {
    ticketModal.style.display = "none";
    currentEditId = null;
  };
  window.closeMovieModal = () => {
    movieModal.style.display = "none";
    currentEditId = null;
  };

  // load phim
  function loadMovieOptions() {
    const select = document.getElementById("movieSelect");
    select.innerHTML = `<option value="">-- Chọn phim --</option>`;

    movies.forEach((m) => {
      select.innerHTML += `<option value="${m.titleVi}">${m.titleVi}</option>`;
    });
  }

  // validate
  function setError(id, msg) {
    document.getElementById(id).textContent = msg;
  }

  function clearErrors() {
    document.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  }

  // thêm vé
  ticketForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    const customer = customerInput.value.trim();
    const movie = movieSelect.value;
    const showtime = showtimeInput.value.trim();
    const seats = seatsInput.value.split(",").map((s) => s.trim());
    const status = document.getElementById("ticketStatus").value;

    if (!customer) return setError("customerError", "Không được trống");
    if (!movie) return setError("movieError", "Chọn phim");

    const price = movies.find((m) => m.titleVi === movie)?.ticketPrice || 90000;

    const newTicket = {
      id: currentEditId || "VE-" + Date.now(),
      customer,
      movie,
      showtime,
      seats,
      total: seats.length * price,
      status,
    };

    if (currentEditId) {
      const i = tickets.findIndex((t) => t.id === currentEditId);
      tickets[i] = newTicket;
    } else {
      tickets.unshift(newTicket);
    }

    applyFilter();
    saveData();
    closeTicketModal();
    currentEditId = null;
  });

  // thêm phim
  movieForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    const t = title.value.trim();
    const d = +duration.value;
    const p = +ticketPrice.value;
    if (!t) return setError("titleError", "Không để trống");
    if (d <= 0 || d > 180) return setError("durationError", "1-180 phút");
    if (p < 0) return setError("priceError", "Không âm");

    const status = document.getElementById("movieStatus").value;
    const posterUrl = document.getElementById("posterUrl").value;

    const newMovie = {
      id: currentEditId || Date.now(),
      titleVi: t,
      genres: genre.value,
      duration: d,
      releaseDate: releaseDate.value,
      ticketPrice: p,
      description: description.value,
      status,
      posterUrl,
    };

    if (currentEditId) {
      const i = movies.findIndex((m) => m.id === currentEditId);
      movies[i] = newMovie;
    } else {
      movies.unshift(newMovie);
    }

    applyFilter();
    saveData();
    closeMovieModal();
    currentEditId = null;
  });

  // tìm
  searchInput.addEventListener("input", applyFilter);

  document.querySelectorAll("#filterStatus button").forEach((btn) => {
    btn.onclick = () => {
      currentStatus = btn.dataset.status;
      applyFilter();
    };
  });
  // thêm phần lọc
  function applyFilter() {
    const key = searchInput.value.toLowerCase();

    if (mode === "ticket") {
      filteredTickets = tickets.filter(
        (t) =>
          t.customer.toLowerCase().includes(key) ||
          t.id.toLowerCase().includes(key),
      );
    } else {
      filteredMovies = movies.filter((m) => {
        const matchName = m.titleVi.toLowerCase().includes(key);
        const matchStatus =
          currentStatus === "all" || m.status === currentStatus;
        return matchName && matchStatus;
      });
    }

    currentPage = 1;
    render();
  }

  //thống kê - stats
  function renderStats() {
    if (mode !== "ticket") return;

    const totalTickets = tickets.length;

    const revenue =
      tickets
        .filter((t) => t.status === "paid")
        .reduce((sum, t) => sum + t.total, 0) / 1000000;

    const pending = tickets.filter((t) => t.status === "pending").length;
    const cards = document.querySelectorAll(".card");
    // Tổng vé
    cards[0].querySelector("p").textContent = totalTickets + " vé";
    // Doanh thu (chỉ tính vé đã thanh toán)
    cards[1].querySelector("p").textContent = revenue.toFixed(2) + " trđ";
    // Cảnh báo
    cards[2].innerHTML = `
    <h3>Chờ xác nhận</h3>
    <p style="color: red;">${pending} vé</p>
  `;
  }

  // auth
  const adminEmail = document.getElementById("adminEmail");
  const logoutBtn = document.getElementById("logoutBtn");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // chưa login đá về login
  if (!currentUser) {
    Swal.fire({
      title: "Bạn cần đăng nhập!",
      text: "Vui lòng đăng nhập để tiếp tục",
      icon: "warning",
    }).then(() => {
      window.location.href = "../pages/login.html";
    });
  } else {
    adminEmail.textContent = currentUser.email;
  }

  // logout - đăng xuất
  logoutBtn.addEventListener("click", function () {
    Swal.fire({
      title: "Bạn chắc chắn muốn đăng xuất?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Đăng xuất",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("currentUser");

        Swal.fire({
          title: "Đã đăng xuất!",
          icon: "success",
          timer: 1200,
          showConfirmButton: false,
        }).then(() => {
          window.location.href = "../pages/login.html";
        });
      }
    });
  });

  applyFilter();
  tabMovie.click();
});
