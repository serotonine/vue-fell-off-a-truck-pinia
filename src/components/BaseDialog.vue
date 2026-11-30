<script setup>
import { useTemplateRef, onMounted } from "vue";
import { useRouter } from "vue-router";
import CloseBtn from "@/components/buttons/BaseCloseBtn.vue";
const dialog = useTemplateRef("dialog");
const router = useRouter();
// Set public.
defineExpose({ closeDialog });

onMounted(() => {
  dialog.value.showModal();
});

function closeDialog() {
  dialog.value.close();
  router.back();
}
</script>
<template>
  <Teleport to="main">
    <dialog ref="dialog">
      <header class="dialog_header">
        <close-btn @click="closeDialog"></close-btn>
      </header>
      <slot></slot>
    </dialog>
  </Teleport>
</template>
<style scoped>
dialog{
  border-radius: 0.5rem;
  border: 1px solid var(--color-base-light);
  max-width: 100ch;
  &::backdrop{
    opacity:0.85;
  }
}
.dialog_header{
  display:flex;
  justify-content: flex-end;
}
</style>
