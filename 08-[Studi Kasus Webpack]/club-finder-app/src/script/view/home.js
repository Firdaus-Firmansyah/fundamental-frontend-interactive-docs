import Utils from '../utils.js';
import SportsApi from '../data/remote/sports-api.js';

const home = () => {
  const searchFormElement = document.querySelector('search-bar');
  
  const clubListContainerElement = document.querySelector('#clubListContainer');
  // Mengambil komponen search-indicator untuk mengatur status waiting/loading
  const searchIndicatorElement = document.querySelector('search-indicator');
  const clubSearchErrorElement = clubListContainerElement.querySelector('club-search-error');
  const clubListElement = clubListContainerElement.querySelector('club-list');

  const showSportClub = async (query) => {
    showLoading();

    try {
      const result = await SportsApi.searchClub(query);
      displayResult(result);
      showClubList();
    } catch (error) {
      clubSearchErrorElement.textContent = error.message;
      showSearchError();
    }
  };

  const onSearchHandler = (event) => {
    event.preventDefault();

    const { query } = event.detail;
    showSportClub(query);
  };

  const displayResult = (clubs) => {
    const clubItemElements = clubs.map((club) => {
      // Membuat instance dari club-item
      const clubItemElement = document.createElement('club-item');
      // Set data melalui setter yang telah kita buat di class ClubItem
      clubItemElement.club = club;
      return clubItemElement;
    });

    Utils.emptyElement(clubListElement);
    // Menggunakan append untuk memasukkan DOM Node (bukan innerHTML string)
    clubListElement.append(...clubItemElements);
  };

  const showClubList = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    Utils.showElement(clubListElement);
  };

  const showLoading = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    
    // Ubah atribut status pada custom element search-indicator
    searchIndicatorElement.status = 'loading';
    Utils.showElement(searchIndicatorElement);
  };
  const showSearchError = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    Utils.showElement(clubSearchErrorElement);
  };


  const showQueryWaiting = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    
    // Ubah atribut status pada custom element search-indicator
    searchIndicatorElement.status = 'waiting';
    Utils.showElement(searchIndicatorElement);
  };

  // Kita mendengarkan event 'search' (custom event yang di-dispatch oleh search-bar)
  searchFormElement.addEventListener('search', onSearchHandler);
  
  showQueryWaiting();
};

export default home;
