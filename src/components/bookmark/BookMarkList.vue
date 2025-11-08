<template>
<div class="bookmarks-section">
  <!-- Search and Filter -->
  <div class="search-filter">
    <input
      type="text"
      v-model="localSearchQuery"
      @input="handleSearchChange"
      placeholder="Filter by title or URL"
      class="search-input"
    >
    <select v-model="localSortOrder" @change="handleSortChange" class="form-input">
      <option value="newest">Newest first</option>
      <option value="oldest">Oldest first</option>
      <option value="title">Title A-Z</option>
    </select>
    <button @click="handleRefresh" class="btn btn-secondary">
      Refresh
    </button>
  </div>

  <!-- Loading State -->
  <div v-if="loading" class="loading">
    Loading bookmarks...
  </div>

  <!-- Bookmarks List -->
  <div v-else class="bookmarks-grid">
    <div 
      v-for="bookmark in bookmarks" 
      :key="bookmark.id" 
      class="bookmark-card"
    >
      <div class="bookmark-content">
        <h3 class="bookmark-title">{{ bookmark.title }}</h3>
        <a 
          :href="bookmark.url" 
          target="_blank" 
          class="bookmark-url"
        >
          {{ bookmark.url }}
        </a>
        <p>{{ formatDate(bookmark.created_at) }}</p>
      </div>
      <div class="bookmark-actions">
        <button 
          @click="handleDelete(bookmark.id)" 
          class="btn btn-delete"
        >
          Delete
        </button>
      </div>
    </div>
  </div>

  <!-- Empty State -->
  <div v-if="!loading && bookmarks.length === 0" class="empty-state">
    <p>No bookmarks yet. Add your first bookmark above!</p>
  </div>
</div>
</template>

<script>
import { ref } from 'vue';

export default {
name: 'BookmarkList',
props: {
  bookmarks: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  searchQuery: {
    type: String,
    default: ''
  },
  sortOrder: {
    type: String,
    default: 'newest'
  }
},
emits: ['delete-bookmark', 'refresh', 'update-search', 'update-sort'],
setup(props, { emit }) {
  const localSearchQuery = ref(props.searchQuery)
  const localSortOrder = ref(props.sortOrder)

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const year = date.getFullYear()
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    
    return `${month}/${day}/${year}, ${hours}:${minutes}:${seconds}`
  }

  const handleDelete = (id) => {
    emit('delete-bookmark', id)
  }

  const handleRefresh = () => {
    emit('refresh')
  }

  const handleSearchChange = () => {
    emit('update-search', localSearchQuery.value)
  }

  const handleSortChange = () => {
    emit('update-sort', localSortOrder.value)
  }

  return {
    localSearchQuery,
    localSortOrder,
    formatDate,
    handleDelete,
    handleRefresh,
    handleSearchChange,
    handleSortChange
  }
}
}
</script>