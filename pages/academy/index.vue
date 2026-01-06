<template>
  <div class="uk-container uk-margin-large-bottom">
    <h1 class="uk-heading-small">
      Academy
    </h1>

    <div uk-grid>
      <div class="uk-width-expand uk-flex uk-flex-right">
        <form class="uk-search uk-width-1-3@s uk-search-default">
          <span uk-search-icon />
          <input v-model="searchInput" v-debounce:300="searchVideos" class="uk-search-input" type="search" placeholder="Search">
        </form>
      </div>
    </div>

    <hr>

    <div v-if="searchInput" class="uk-margin-medium-bottom">
      <div class="uk-margin-small-bottom">
        <span class="uk-text-lead">
          Search Results for "{{ searchInput }}"
        </span>
      </div>

      <div class="uk-flex uk-flex-center">
        <span v-if="searchLoading" class="uk-margin-small-right" uk-spinner="ratio: 3" />
      </div>

      <vue-horizontal ref="horizontal" responsive>
        <div v-for="(video,index) in searchResults" :key="index" class="uk-width-1-3" @click="openModal(video)">
          <video-clickable-card :image-url="video.banner" />
        </div>
      </vue-horizontal>

      <hr>
    </div>

    <div class="uk-margin-small-bottom">
      <span class="uk-text-lead">
        Videos
      </span>
    </div>

    <div class="uk-text-center uk-margin-small-top uk-grid-medium" uk-grid>
      <div v-for="(video,index) in videos" :key="index" class="uk-width-1-3@m" @click="openModal(video)">
        <video-clickable-card :image-url="video.banner" />
      </div>
    </div>

    <vk-modal size="container" center :show.sync="showModal">
      <button class="uk-modal-close-outside" type="button" uk-close />
      <iframe
        v-if="showModal"
        :src="videoUrl"
        width="1920"
        height="1080"
        frameborder="0"
        uk-video
        uk-responsive
      />
    </vk-modal>
  </div>
</template>

<script>
import VueHorizontal from 'vue-horizontal'
import VideoClickableCard from '../../components/VideoClickableCard.vue'

export default {
  components: { VueHorizontal, VideoClickableCard },
  data: () => {
    return {
      videos: [],
      searchResults: [],
      searchLoading: false,
      searchInput: '',
      showModal: false,
      videoUrl: '',
      videoTitle: ''
    }
  },
  mounted () {
    this.getVideos()
  },
  methods: {
    openModal (video) {
      this.videoUrl = video.url_address
      this.videoTitle = video.name
      this.showModal = true
    },
    searchVideos () {
      this.searchResults = []
      if (!this.searchInput) { return }

      this.searchLoading = true

      fetch('https://marketing.genexist.com/api/videos/?format=json&cat=0&limit=99999&search=' + this.searchInput)
        .then((response) => {
          return response.json()
        })
        .then((data) => {
          this.searchResults = data
          this.$refs.horizontal.refresh()
        })
        .then(() => {
          this.searchLoading = false
        })
    },
    getVideos () {
      fetch('https://marketing.genexist.com/api/videos/?format=json&cat=22')
        .then((response) => {
          return response.json()
        })
        .then((data) => {
          this.videos = data
        })
    }
  }
}
</script>

<style lang='css' scoped>

   .container {
    position: relative;
    overflow: hidden;
    width: 100%;
    padding-top: 56.25%; /* 16:9 Aspect Ratio (divide 9 by 16 = 0.5625) */
  }

  /* Then style the iframe to fit in the container div with full height and width */
  .responsive-iframe {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;
  }

</style>
