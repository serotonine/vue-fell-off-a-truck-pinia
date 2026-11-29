<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { useAuthStore } from "@/stores/auth.store.js";
import { useBlogStore } from "@/stores/blog.store.js";
import { ThumbsDown, ThumbsUp } from "@lucide/vue";
import CloseBtn from "@/components/buttons/BaseCloseBtn.vue";
import EditBtn from "@/components/buttons/BaseEditBtn.vue";
import Tag from "@/components/blog/BasePostTag.vue";
const props = defineProps({
  post: { type: Object, required: true },
});
const { user } = storeToRefs(useAuthStore());
const { setLikes, removePost } = useBlogStore();
const tags = computed(()=>props.post.tags.sort() )
// Events.
</script>
<template>
  <article class="post">
    <header>
      <div class="post_tags">
        <Tag
          v-for="tag in tags"
          :key="`${post.id}_${tag}`"
          :tag="tag"
        ></Tag>
      </div>
      <h3>{{ post.id }} : {{ post.title }}</h3>
    </header>
    <p>{{ post.body }}</p>
    <p class="post_reactions">
      <button @click="setLikes(post.id, true)" class="btn btn-reset"
        ><ThumbsUp :size="18"></ThumbsUp> {{ post.reactions.likes }}</button
      >
      <button @click="setLikes(post.id, false)" class="btn btn-reset"
        ><ThumbsDown :size="18"></ThumbsDown>{{ post.reactions.dislikes }}</button
      >
    </p>
    <footer v-if="user && user.role === 'editor'" class="post_footer flex">
      <close-btn @click="removePost(post.id)" :trash="true"></close-btn>
      <router-link :to="{ name: 'blog-edit-post', params: { postId: post.id } }"
        ><edit-btn></edit-btn
      ></router-link>
    </footer>
  </article>
</template>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
}
.post_reactions {
  display: flex;
  gap: 1rem;
  align-items: center;
  button {
    display: flex;
    gap: 0.25rem;
    align-items: center;
  }
}
.post_tags {
  display: flex;
  gap: 0.5em;
  margin: 1em 0;
}
.post_footer {
  flex: 1;
  margin-bottom: 1em;
  justify-content: flex-end;
  align-items: self-end;
}
</style>
