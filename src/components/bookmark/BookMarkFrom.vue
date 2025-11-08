<template>
  <div class="add-bookmark-section">
    <form @submit.prevent="handleSubmit" class="bookmark-form">
      <div class="form-group">
        <input
          type="text"
          v-model="localForm.title"
          placeholder="Title"
          required
          class="form-input"
        />
      </div>
      <div class="form-group">
        <input
          type="url"
          v-model="localForm.url"
          placeholder="https://example.com"
          required
          class="form-input"
        />
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn-primary">Add</button>
      </div>
    </form>
    <p>Title 2-120 chars, URL must start with http or https.</p>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'BookmarkForm',
  emits: ['add-bookmark'],
  setup(props, { emit }) {
    const localForm = ref({
      title: '',
      url: '',
    });

    const handleSubmit = () => {
      // Validate title length
      if (
        localForm.value.title.length < 2 ||
        localForm.value.title.length > 120
      ) {
        alert('Title must be between 2 and 120 characters');
        return;
      }

      // Emit the form data to parent
      emit('add-bookmark', { ...localForm.value });

      // Reset form
      localForm.value = {
        title: '',
        url: '',
      };
    };

    return {
      localForm,
      handleSubmit,
    };
  },
};
</script>
