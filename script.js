// IMS458: vanilla JavaScript. Catalogue data and visitor interactions.
const catalogue = [{"id": "LDHC-001", "title": "Limbang Regional Museum", "category": "Photographs", "creator": "Jacob Mojiwat", "date": "24 November 2016", "format": "JPEG digital photograph", "location": "Limbang, Sarawak", "desc": "A photograph of the regional museum taken in 2016. The building reproduces the historic fort design.", "provenance": "Wikimedia Commons public file page", "rights": "CC BY 2.0", "rightsUrl": "https://creativecommons.org/licenses/by/2.0/", "source": "https://commons.wikimedia.org/wiki/File:Limbang_Regional_Museum_%2830562306633%29.jpg", "image": "fort"}, {"id": "LDHC-002", "title": "View from Limbang Regional Museum", "category": "Photographs", "creator": "Jacob Mojiwat", "date": "24 November 2016", "format": "JPEG digital photograph", "location": "Limbang, Sarawak", "desc": "A photograph showing the surroundings from the regional museum.", "provenance": "Wikimedia Commons public file page", "rights": "CC BY 2.0", "rightsUrl": "https://creativecommons.org/licenses/by/2.0/", "source": "https://commons.wikimedia.org/wiki/File:Limbang_Regional_Museum_%2830562310683%29.jpg", "image": "river"}, {"id": "LDHC-003", "title": "Limbang Regional Museum, portrait view", "category": "Photographs", "creator": "Jacob Mojiwat", "date": "24 November 2016", "format": "JPEG digital photograph", "location": "Limbang, Sarawak", "desc": "Another photographic record of the regional museum.", "provenance": "Wikimedia Commons public file page", "rights": "CC BY 2.0", "rightsUrl": "https://creativecommons.org/licenses/by/2.0/", "source": "https://commons.wikimedia.org/wiki/File:Limbang_Regional_Museum_%2831369658745%29.jpg", "image": "museum-view"}, {"id": "LDHC-004", "title": "Limbang Town", "category": "Photographs", "creator": "Taka Nozaki", "date": "23 December 2010", "format": "JPEG digital photograph", "location": "Limbang, Sarawak", "desc": "A view of Limbang town photographed in 2010.", "provenance": "Wikimedia Commons public file page", "rights": "CC BY-SA 3.0", "rightsUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "source": "https://commons.wikimedia.org/wiki/File:Limbang_Town_-_panoramio.jpg", "image": "town"}, {"id": "LDHC-005", "title": "Entry stamp from Limbang wharf", "category": "Documents", "creator": "Slleong", "date": "27 December 2009 (source date)", "format": "JPEG image of a passport stamp", "location": "Limbang, Sarawak", "desc": "A public-domain image of an entry stamp associated with Limbang wharf. The source date describes the uploaded image, not necessarily the date of travel.", "provenance": "Wikimedia Commons public file page", "rights": "Public domain", "rightsUrl": "https://creativecommons.org/publicdomain/mark/1.0/", "source": "https://commons.wikimedia.org/wiki/File:Malaysia_limbang_entry2.JPG", "image": "stamp"}, {"id": "LDHC-006", "title": "Bamboo musical instruments", "category": "Cultural Heritage", "creator": "Specific maker not documented", "date": "Specific object date not documented", "format": "Educational topic record (text)", "location": "Limbang region, Sarawak", "desc": "The Old Fort introduces bamboo-band traditions as part of its regional cultural displays.", "provenance": "Sarawak Museum Department: Limbang Old Fort overview", "rights": "Original summary; no object image reproduced", "rightsUrl": "", "source": "https://museum.sarawak.gov.my/web/subpage/webpage_view/100", "image": ""}, {"id": "LDHC-007", "title": "Traditional salt making", "category": "Cultural Heritage", "creator": "Specific maker not documented", "date": "Specific object date not documented", "format": "Educational topic record (text)", "location": "Limbang region, Sarawak", "desc": "Salt production is one of the cultural practices described by the Old Fort.", "provenance": "Sarawak Museum Department: Limbang Old Fort overview", "rights": "Original summary; no object image reproduced", "rightsUrl": "", "source": "https://museum.sarawak.gov.my/web/subpage/webpage_view/100", "image": ""}, {"id": "LDHC-008", "title": "Traditional beadwork", "category": "Cultural Heritage", "creator": "Specific maker not documented", "date": "Specific object date not documented", "format": "Educational topic record (text)", "location": "Limbang region, Sarawak", "desc": "The Old Fort includes beadwork among its cultural display themes.", "provenance": "Sarawak Museum Department: Limbang Old Fort overview", "rights": "Original summary; no object image reproduced", "rightsUrl": "", "source": "https://museum.sarawak.gov.my/web/subpage/webpage_view/100", "image": ""}, {"id": "LDHC-009", "title": "Bark cloth", "category": "Cultural Heritage", "creator": "Specific maker not documented", "date": "Specific object date not documented", "format": "Educational topic record (text)", "location": "Limbang region, Sarawak", "desc": "Bark cloth is a cultural material mentioned in the museum overview.", "provenance": "Sarawak Museum Department: Limbang Old Fort overview", "rights": "Original summary; no object image reproduced", "rightsUrl": "", "source": "https://museum.sarawak.gov.my/web/subpage/webpage_view/100", "image": ""}, {"id": "LDHC-010", "title": "Traditional brassware", "category": "Cultural Heritage", "creator": "Specific maker not documented", "date": "Specific object date not documented", "format": "Educational topic record (text)", "location": "Limbang region, Sarawak", "desc": "Brassware is among the cultural material topics presented at the Old Fort.", "provenance": "Sarawak Museum Department: Limbang Old Fort overview", "rights": "Original summary; no object image reproduced", "rightsUrl": "", "source": "https://museum.sarawak.gov.my/web/subpage/webpage_view/100", "image": ""}, {"id": "LDHC-011", "title": "Basketry", "category": "Cultural Heritage", "creator": "Specific maker not documented", "date": "Specific object date not documented", "format": "Educational topic record (text)", "location": "Limbang region, Sarawak", "desc": "Basketry is included in the museum description and illustrates the importance of weaving traditions.", "provenance": "Sarawak Museum Department: Limbang Old Fort overview", "rights": "Original summary; no object image reproduced", "rightsUrl": "", "source": "https://museum.sarawak.gov.my/web/subpage/webpage_view/100", "image": ""}];

// Responsive navigation and dropdown
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-nav');
const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdown = document.getElementById('collection-menu');
function closeDropdown() {
  dropdown.hidden = true;
  dropdownToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  if (!open) closeDropdown();
});
dropdownToggle.addEventListener('click', () => {
  const open = dropdown.hidden;
  dropdown.hidden = !open;
  dropdownToggle.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-group')) closeDropdown();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !dropdown.hidden) {
    closeDropdown();
    dropdownToggle.focus();
  }
});

// Search and filter the records on the Collections page.
const search = document.getElementById('search');
if (search) {
  const cards = Array.from(document.querySelectorAll('.record'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty');
  const crumb = document.getElementById('crumb-category');
  let selected = new URLSearchParams(location.search).get('category') || 'All';
  if (!filters.some(button => button.dataset.filter === selected)) selected = 'All';

  function refresh() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesCategory = selected === 'All' || card.dataset.category === selected;
      const matchesSearch = query.split(/\s+/).every(word => card.dataset.search.toLowerCase().includes(word));
      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) visible++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
    count.textContent = visible + (visible === 1 ? ' record' : ' records');
    empty.hidden = visible !== 0;
    crumb.textContent = selected === 'All' ? '' : ' / ' + selected;
  }
  search.addEventListener('input', refresh);
  filters.forEach(button => button.addEventListener('click', () => {
    selected = button.dataset.filter;
    refresh();
  }));
  document.getElementById('reset').addEventListener('click', () => {
    selected = 'All';
    search.value = '';
    refresh();
    search.focus();
  });
  refresh();

  // A native dialog displays metadata from a local object array.
  const dialog = document.getElementById('metadata-dialog');
  const title = document.getElementById('metadata-title');
  const content = document.getElementById('metadata-content');
  let opener = null;
  function addField(list, label, value, url) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = value;
      dd.append(link);
    } else dd.textContent = value;
    list.append(dt, dd);
  }
  document.querySelectorAll('.metadata-open').forEach(button => {
    button.addEventListener('click', () => {
      const record = catalogue.find(item => item.id === button.dataset.id);
      if (!record) return;
      opener = button;
      title.textContent = record.title;
      content.replaceChildren();
      if (record.image) {
        const image = document.createElement('img');
        image.src = 'images/' + record.image + '.jpg';
        image.alt = record.title;
        image.className = 'metadata-picture';
        content.append(image);
      }
      const list = document.createElement('dl');
      list.className = 'meta';
      addField(list, 'Reference', record.id + ' (student catalogue)');
      addField(list, 'Title', record.title);
      addField(list, 'Category', record.category);
      addField(list, 'Creator', record.creator);
      addField(list, 'Date', record.date);
      addField(list, 'Format', record.format);
      addField(list, 'Location', record.location);
      addField(list, 'Description', record.desc);
      addField(list, 'Provenance', record.provenance);
      addField(list, 'Rights', record.rights, record.rightsUrl);
      addField(list, 'Source', 'Open original source', record.source);
      content.append(list);
      dialog.showModal();
    });
  });
  document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
}
