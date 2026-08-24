document.addEventListener('DOMContentLoaded', function () {

  /* -----------------------------------------------------------
     Mobile nav toggle (replaces Bootstrap's data-bs-toggle).
     NOTE: Bootstrap's own collapse JS (bootstrap.bundle.min.js)
     also listens to the data-bs-toggle="collapse" attribute on
     this same button. This handler is kept so the original
     .open class + CSS (which preserves the original design)
     keeps working exactly as before.
  ----------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var navCollapse = document.getElementById('navCollapse');
  if (navToggle && navCollapse) {
    navToggle.addEventListener('click', function () {
      navCollapse.classList.toggle('open');
    });
  }

  /* Menu dropdown: hover works via CSS alone */
  var menuDropdown = document.getElementById('menuDropdown');
  if (menuDropdown) {
    var dropdownToggle = menuDropdown.querySelector('.dropdown-toggle');
    dropdownToggle.addEventListener('click', function (e) {
      if (window.innerWidth <= 700) {
        e.preventDefault();
        menuDropdown.classList.toggle('open');
      }
    });
  }

  /* -----------------------------------------------------------
     Dismissible alerts (replaces Bootstrap's data-bs-dismiss).
  ----------------------------------------------------------- */
  document.querySelectorAll('.alert-close').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var alertEl = btn.closest('.alert');
      if (alertEl) alertEl.remove();
    });
  });

  /* -----------------------------------------------------------
     Fire a dismissible "added to cart" alert whenever an
     "Add to Cart" button is clicked, on any page.
  ----------------------------------------------------------- */
  var holder = document.getElementById('cartAlertHolder');
  document.querySelectorAll('.add-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var itemName = btn.closest('.card').querySelector('h3').textContent;
      if (holder) {
        holder.innerHTML =
          '<div class="alert alert-success alert-dismissible">' +
          '<strong>' + itemName + '</strong> added to cart.' +
          '<button type="button" class="alert-close" aria-label="Close">&times;</button>' +
          '</div>';
        holder.querySelector('.alert-close').addEventListener('click', function () {
          holder.innerHTML = '';
        });
      }
    });
  });

  /* -----------------------------------------------------------
     Client-side pagination for the menu grid.
     Splits #menuGrid's card children into pages of 6 and
     builds the .pagination / .page-item / .page-link markup
     (Task 5: Bootstrap pagination classes).
  ----------------------------------------------------------- */
  var pageSize = 6;
  var menuGrid = document.getElementById('menuGrid');
  var paginationEl = document.getElementById('menuPagination');
  var totalPages = 1;
  var currentPage = 1;
  var cards = [];

  if (menuGrid && paginationEl) {
    cards = Array.prototype.slice.call(menuGrid.children);
    totalPages = Math.max(1, Math.ceil(cards.length / pageSize));

    var html = '<li class="page-item"><a class="page-link" href="#" data-page="prev">Previous</a></li>';
    for (var p = 1; p <= totalPages; p++) {
      html += '<li class="page-item"><a class="page-link" href="#" data-page="' + p + '">' + p + '</a></li>';
    }
    html += '<li class="page-item"><a class="page-link" href="#" data-page="next">Next</a></li>';
    paginationEl.innerHTML = html;

    showPage(1);

    paginationEl.addEventListener('click', function (e) {
      if (e.target.tagName !== 'A') return;
      e.preventDefault();
      var val = e.target.getAttribute('data-page');
      if (val === 'next') currentPage = Math.min(totalPages, currentPage + 1);
      else if (val === 'prev') currentPage = Math.max(1, currentPage - 1);
      else currentPage = parseInt(val, 10);
      showPage(currentPage);
    });
  }

  function showPage(page) {
    currentPage = page;
    cards.forEach(function (card, i) {
      var onThisPage = i >= (page - 1) * pageSize && i < page * pageSize;
      card.style.display = onThisPage ? '' : 'none';
    });
    var items = paginationEl.querySelectorAll('li');
    items.forEach(function (li) { li.classList.remove('active'); });
    var activeLink = paginationEl.querySelector('[data-page="' + page + '"]');
    if (activeLink) activeLink.closest('li').classList.add('active');
  }

  /* -----------------------------------------------------------
     Search box: filters the menu grid live, hides pagination
     while a search term is active.
  ----------------------------------------------------------- */
  var searchInput = document.getElementById('siteSearch');
  if (searchInput && menuGrid) {
    searchInput.addEventListener('input', function () {
      var term = searchInput.value.trim().toLowerCase();
      if (term === '') {
        showPage(1);
        paginationEl.style.display = '';
        return;
      }
      paginationEl.style.display = 'none';
      cards.forEach(function (card) {
        var name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = name.indexOf(term) !== -1 ? '' : 'none';
      });
    });
  }
});
