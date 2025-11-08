<template>
  <div class="container">
    <header class="app-header">
      <h1>Tiny Bookmarks</h1>
      <p>
        Add, list, and delete bookmarks. Optimistic UI on add and delete. Filter
        and sort included.
      </p>
    </header>

    <!-- Bookmark Form Component -->
    <BookmarkForm @add-bookmark="addBookmark" />

    <!-- Bookmark List Component -->
    <BookmarkList
      :bookmarks="sortedAndFilteredBookmarks"
      :loading="loading"
      :searchQuery="searchQuery"
      :sortOrder="sortOrder"
      @delete-bookmark="deleteBookmark"
      @refresh="fetchBookmarks"
      @update-search="updateSearch"
      @update-sort="updateSort"
    />
  </div>
</template>

<script>
import { supabase } from '../supabase.js';
import { ref, onMounted, computed } from 'vue';
import BookmarkForm from '../components/bookmark/BookMarkFrom.vue';
import BookmarkList from '../components/bookmark/BookMarkList.vue';

export default {
  name: 'App',
  components: {
    BookmarkForm,
    BookmarkList,
  },
  setup() {
    const bookmarks = ref([]);
    const loading = ref(false);
    const searchQuery = ref('');
    const sortOrder = ref('newest');

    // Computed property for filtered and sorted bookmarks
    const sortedAndFilteredBookmarks = computed(() => {
      let filtered = bookmarks.value;

      // Filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase();
        filtered = filtered.filter(
          (bookmark) =>
            bookmark.title.toLowerCase().includes(query) ||
            bookmark.url.toLowerCase().includes(query)
        );
      }

      // Sort
      const sorted = [...filtered];
      if (sortOrder.value === 'newest') {
        sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      } else if (sortOrder.value === 'oldest') {
        sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      } else if (sortOrder.value === 'title') {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
      }

      return sorted;
    });

    // Fetch all bookmarks
    const fetchBookmarks = async () => {
      loading.value = true;
      try {
        const { data, error } = await supabase
          .from('bookmarks')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        bookmarks.value = data || [];
      } catch (error) {
        console.error('Error fetching bookmarks:', error);
      } finally {
        loading.value = false;
      }
    };

    // Add new bookmark (with optimistic UI)
    const addBookmark = async (formData) => {
      // Create optimistic bookmark
      const optimisticBookmark = {
        id: Date.now(),
        title: formData.title,
        url: formData.url,
        created_at: new Date().toISOString(),
        _optimistic: true,
      };

      // Add optimistically
      bookmarks.value.unshift(optimisticBookmark);

      try {
        const { data, error } = await supabase
          .from('bookmarks')
          .insert([
            {
              title: formData.title,
              url: formData.url,
            },
          ])
          .select();

        if (error) throw error;

        // Replace optimistic bookmark with real one
        const index = bookmarks.value.findIndex(
          (b) => b.id === optimisticBookmark.id
        );
        if (index !== -1) {
          bookmarks.value[index] = data[0];
        }
      } catch (error) {
        console.error('Error adding bookmark:', error);
        // Remove optimistic bookmark on error
        bookmarks.value = bookmarks.value.filter(
          (b) => b.id !== optimisticBookmark.id
        );
        alert('Error adding bookmark');
      }
    };

    // Delete bookmark (with optimistic UI)
    const deleteBookmark = async (id) => {
      // Store bookmark for potential rollback
      const bookmarkToDelete = bookmarks.value.find((b) => b.id === id);
      if (!bookmarkToDelete) return;

      // Optimistically remove
      bookmarks.value = bookmarks.value.filter(
        (bookmark) => bookmark.id !== id
      );

      try {
        const { error } = await supabase
          .from('bookmarks')
          .delete()
          .eq('id', id);

        if (error) throw error;
      } catch (error) {
        console.error('Error deleting bookmark:', error);
        // Rollback on error
        bookmarks.value.push(bookmarkToDelete);
        alert('Error deleting bookmark');
      }
    };

    // Update search query
    const updateSearch = (query) => {
      searchQuery.value = query;
    };

    // Update sort order
    const updateSort = (order) => {
      sortOrder.value = order;
    };

    // Fetch bookmarks on component mount
    onMounted(() => {
      fetchBookmarks();
    });

    return {
      bookmarks,
      loading,
      searchQuery,
      sortOrder,
      sortedAndFilteredBookmarks,
      addBookmark,
      deleteBookmark,
      fetchBookmarks,
      updateSearch,
      updateSort,
    };
  },
};
</script>
