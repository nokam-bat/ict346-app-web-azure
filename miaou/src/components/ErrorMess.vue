<script setup>
defineProps({ message: { type: String, required: true } })
defineEmits(['retry'])
</script>

<template>
  <p role="alert">{{ message }} <button class="plain" @click="$emit('retry')">Réessayer</button></p>
</template>
