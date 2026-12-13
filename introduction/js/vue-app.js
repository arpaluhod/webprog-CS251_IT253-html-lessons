import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const { createApp, ref } = Vue;

// ---------------------------------------------------------------
// Picture Gallery — Vue component with a click-to-enlarge lightbox
// ---------------------------------------------------------------
createApp({
  setup() {
    const photos = ref([
      { src: 'images/IMG_20250118_162951.jpg', alt: 'Gallery photo 1' },
      { src: 'images/received_398253056073193.jpeg', alt: 'Gallery photo 2' },
      { src: 'images/IMG_20251129_120456.jpg', alt: 'Gallery photo 3' },
      { src: 'images/IMG_20260422_101652.jpg', alt: 'Gallery photo 4' }
    ]);
    const activeIndex = ref(null);

    function open(i) { activeIndex.value = i; }
    function close() { activeIndex.value = null; }
    function next() { activeIndex.value = (activeIndex.value + 1) % photos.value.length; }
    function prev() { activeIndex.value = (activeIndex.value - 1 + photos.value.length) % photos.value.length; }

    window.addEventListener('keydown', (e) => {
      if (activeIndex.value === null) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    return { photos, activeIndex, open, close, next, prev };
  }
}).mount('#gallery-app');


// ---------------------------------------------------------------

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const configured = firebaseConfig.apiKey !== "YOUR_API_KEY";
let guestbookRef = null;

if (configured) {
  const firebaseApp = initializeApp(firebaseConfig);
  const db = getFirestore(firebaseApp);
  guestbookRef = collection(db, 'guestbook');
}

createApp({
  setup() {
    const name = ref('');
    const message = ref('');
    const entries = ref([]);
    const loading = ref(configured);
    const sending = ref(false);
    const error = ref('');

    if (configured) {
      const q = query(guestbookRef, orderBy('createdAt', 'desc'), limit(50));
      onSnapshot(
        q,
        (snap) => {
          entries.value = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
          loading.value = false;
        },
        (err) => {
          loading.value = false;
          error.value = 'Could not load entries right now.';
          console.error(err);
        }
      );
    }

    async function submitEntry() {
      error.value = '';
      if (!name.value || !message.value) return;
      sending.value = true;
      try {
        await addDoc(guestbookRef, {
          name: name.value.slice(0, 40),
          message: message.value.slice(0, 280),
          createdAt: serverTimestamp()
        });
        name.value = '';
        message.value = '';
      } catch (e) {
        error.value = 'Could not post your message. Try again in a bit.';
        console.error(e);
      } finally {
        sending.value = false;
      }
    }

    return { configured, name, message, entries, loading, sending, error, submitEntry };
  }
}).mount('#guestbook-app');
