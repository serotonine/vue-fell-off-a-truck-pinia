<script setup>
import { AUTH_ROLES } from "@/config";
import { capitalize } from "@/utils/utils";
import { ref, useTemplateRef, computed} from "vue";
import { useAuthStore, } from "@/stores/auth.store";
import { useRouter , useRoute} from "vue-router";
import BaseDialog from "../BaseDialog.vue";
const auth = useAuthStore();
const router = useRouter();
const route = useRoute();
const baseDialog = useTemplateRef("baseDialog");
const role = ref(null);
const error = ref("");
const redirect = computed(()=> route.query.redirect ?? null);


// Login.
const log = () => {
  if (role.value) {
    // AuthStore.
  auth.login(role.value);
  if (redirect.value) {
  const target = router.resolve(redirect.value);
  const requiredRoles = target.meta?.roles;
  const hasPermission = !requiredRoles || requiredRoles.includes(role.value);
  hasPermission ? router.replace(redirect.value) : baseDialog.value.closeDialog();
} else {
  baseDialog.value.closeDialog();
}
    
  } else {
    // Output in template.
    error.value = "Error...";
  }
};
</script>
<template>
 <base-dialog ref="baseDialog">
    <h5 v-if="redirect">You need to be authentified as Customer<br>in order to access your cart and favorites.</h5>
    <!-- <form @submit.prevent="log"> -->
      <fieldset>
        <legend>Authentification</legend>
        <select name="selectRole"  v-model="role" @change="log">
          <option :value="null">Choose a role</option>
          <option v-for="role in AUTH_ROLES" :key="role" :value="role">{{ capitalize(role) }}</option>
        </select>
      </fieldset>
      <output>{{ error }}</output>
    <!-- </form> -->
 </base-dialog>
</template>

<style scoped>
form {
  width: max-content;
  margin: 0 auto;
  button {
    margin-left: 0.5em;
  }
}
</style>
