<template>
  <vk-card class="clickable-card">
    <div slot="media-top">
      <img :data-src="imageUrl" uk-img>
    </div>
  </vk-card>
</template>

<script>
export default {
  props: {
    imageUrl: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang='css' scoped>
   .clickable-card { cursor: pointer; }

</style>
