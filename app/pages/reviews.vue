<template>
  <div class="reviews-page">
    <div class="reviews-container">
      <!-- Header -->
      <header class="reviews-header">
        <div class="header-content">
          <div class="header-left">
            <BaseButton variant="ghost" @click="$router.go(-1)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Back
            </BaseButton>
            <h1 class="page-title">Product Reviews</h1>
          </div>
          <div class="header-actions">
            <BaseButton variant="outline" @click="writeReview">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Write Review
            </BaseButton>
          </div>
        </div>
      </header>

      <!-- Review Stats -->
      <div class="stats-overview">
        <div class="main-stats">
          <div class="average-rating">
            <div class="rating-number">{{ averageRating.toFixed(1) }}</div>
            <div class="rating-stars">
              <StarRating :rating="averageRating" :size="24" readonly />
            </div>
            <div class="total-reviews">{{ totalReviews }} Reviews</div>
          </div>
          
          <div class="rating-distribution">
            <div v-for="star in 5" :key="star" class="rating-bar">
              <span class="star-label">{{ 6 - star }} star</span>
              <div class="bar-container">
                <div class="bar-fill" :style="{ width: getRatingPercentage(6 - star) + '%' }"></div>
              </div>
              <span class="star-count">{{ getRatingCount(6 - star) }}</span>
            </div>
          </div>
        </div>

        <div class="side-stats">
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3>{{ verifiedReviews }}</h3>
              <p>Verified Reviews</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="stat-content">
              <h3>{{ withPhotosReviews }}</h3>
              <p>With Photos</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="search-section">
        <div class="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="search-icon">
            <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search reviews..."
            class="search-input"
          />
        </div>
        <div class="filter-controls">
          <select v-model="sortBy" class="sort-select">
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
            <option value="rating-high">Highest Rating</option>
            <option value="rating-low">Lowest Rating</option>
            <option value="verified">Verified Only</option>
          </select>
          <select v-model="filterBy" class="filter-select">
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
            <option value="verified">Verified Only</option>
            <option value="with-photos">With Photos</option>
          </select>
        </div>
      </div>

      <!-- Reviews Content -->
      <div class="reviews-content">
        <div v-if="filteredReviews.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <h3>{{ searchQuery ? 'No reviews found' : 'No reviews yet' }}</h3>
          <p>{{ searchQuery ? 'Try adjusting your search terms' : 'Be the first to review this product!' }}</p>
          <BaseButton v-if="!searchQuery" @click="writeReview">
            Write First Review
          </BaseButton>
        </div>

        <div v-else class="reviews-list">
          <div 
            v-for="review in filteredReviews" 
            :key="review.id"
            class="review-card"
          >
            <div class="review-header">
              <div class="reviewer-info">
                <div class="reviewer-avatar">
                  <img 
                    :src="review.reviewer.avatar" 
                    :alt="review.reviewer.name"
                    @error="handleImageError"
                  />
                </div>
                <div class="reviewer-details">
                  <h4 class="reviewer-name">{{ review.reviewer.name }}</h4>
                  <div class="review-meta">
                    <StarRating :rating="review.rating" :size="16" readonly />
                    <span class="review-date">{{ formatDate(review.date) }}</span>
                    <span v-if="review.verified" class="verified-badge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                      </svg>
                      Verified Purchase
                    </span>
                  </div>
                </div>
              </div>
              <div class="review-actions">
                <BaseButton 
                  variant="ghost" 
                  size="sm"
                  @click="markHelpful(review)"
                  :class="{ active: review.helpful }"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  Helpful ({{ review.helpfulCount }})
                </BaseButton>
                <BaseButton 
                  variant="ghost" 
                  size="sm"
                  @click="reportReview(review)"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                  Report
                </BaseButton>
              </div>
            </div>

            <div class="review-content">
              <h3 class="review-title">{{ review.title }}</h3>
              <p class="review-text">{{ review.content }}</p>
              
              <div v-if="review.images && review.images.length > 0" class="review-images">
                <div 
                  v-for="(image, index) in review.images" 
                  :key="index"
                  class="review-image"
                  @click="viewImage(image)"
                >
                  <img :src="image" :alt="`Review image ${index + 1}`" />
                </div>
              </div>

              <div v-if="review.pros && review.cons" class="review-pros-cons">
                <div class="pros">
                  <h4>Pros</h4>
                  <ul>
                    <li v-for="pro in review.pros" :key="pro">{{ pro }}</li>
                  </ul>
                </div>
                <div class="cons">
                  <h4>Cons</h4>
                  <ul>
                    <li v-for="con in review.cons" :key="con">{{ con }}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div v-if="review.response" class="review-response">
              <div class="response-header">
                <div class="response-info">
                  <div class="response-avatar">
                    <img src="/logo.png" alt="Echoo" />
                  </div>
                  <div>
                    <h4>Echoo Team</h4>
                    <span class="response-date">{{ formatDate(review.response.date) }}</span>
                  </div>
                </div>
              </div>
              <p class="response-content">{{ review.response.content }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Write Review Modal -->
    <div v-if="showReviewModal" class="modal-overlay" @click="closeReviewModal">
      <div class="modal-content review-modal" @click.stop>
        <div class="modal-header">
          <h2>Write a Review</h2>
          <button class="close-button" @click="closeReviewModal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        
        <form @submit.prevent="submitReview" class="review-form">
          <div class="form-group">
            <label>Rating</label>
            <StarRating v-model="newReview.rating" :size="32" />
          </div>

          <div class="form-group">
            <label for="title">Review Title</label>
            <input 
              id="title"
              v-model="newReview.title"
              type="text" 
              placeholder="Summarize your experience"
              required
            />
          </div>

          <div class="form-group">
            <label for="content">Your Review</label>
            <textarea 
              id="content"
              v-model="newReview.content"
              placeholder="Tell us about your experience with this product"
              rows="6"
              required
            ></textarea>
          </div>

          <div class="form-group">
            <label>Pros (Optional)</label>
            <input 
              v-model="prosInput"
              type="text" 
              placeholder="What did you like? (comma separated)"
            />
          </div>

          <div class="form-group">
            <label>Cons (Optional)</label>
            <input 
              v-model="consInput"
              type="text" 
              placeholder="What could be improved? (comma separated)"
            />
          </div>

          <div class="form-actions">
            <BaseButton variant="outline" @click="closeReviewModal">
              Cancel
            </BaseButton>
            <BaseButton type="submit" :loading="isSubmitting">
              Submit Review
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

definePageMeta({ 
  layout: 'main'
})

// Star Rating Component
const StarRating = {
  props: {
    rating: { type: Number, default: 0 },
    size: { type: Number, default: 16 },
    readonly: { type: Boolean, default: false }
  },
  emits: ['update:rating'],
  setup(props: any, { emit }: any) {
    const stars = computed(() => {
      const fullStars = Math.floor(props.rating)
      const hasHalfStar = props.rating % 1 !== 0
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
      
      return [
        ...Array(fullStars).fill('full'),
        ...(hasHalfStar ? ['half'] : []),
        ...Array(emptyStars).fill('empty')
      ]
    })

    const setRating = (value: number) => {
      if (!props.readonly) {
        emit('update:rating', value)
      }
    }

    return { stars, setRating }
  },
  template: `
    <div class="star-rating" :style="{ fontSize: size + 'px' }">
      <span 
        v-for="(star, index) in stars" 
        :key="index"
        :class="['star', star]"
        @click="!readonly && setRating(index + 1)"
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </span>
    </div>
  `
}

// State
const searchQuery = ref('')
const sortBy = ref('recent')
const filterBy = ref('all')
const showReviewModal = ref(false)
const isSubmitting = ref(false)
const prosInput = ref('')
const consInput = ref('')

const newReview = ref({
  rating: 0,
  title: '',
  content: ''
})

// Reviews data
const reviews = ref([
  {
    id: 1,
    rating: 5,
    title: 'Excellent Product!',
    content: 'I absolutely love this product! The quality is outstanding and it exceeded my expectations. The customer service was also great when I had questions.',
    date: '2024-01-20',
    verified: true,
    helpful: false,
    helpfulCount: 23,
    images: ['/placeholder.png', '/placeholder.png'],
    pros: ['High quality', 'Great value', 'Fast shipping'],
    cons: ['None'],
    reviewer: {
      name: 'Sarah Johnson',
      avatar: '/placeholder.png'
    },
    response: {
      date: '2024-01-21',
      content: 'Thank you so much for your wonderful review! We\'re thrilled to hear you love the product. Your satisfaction is our top priority!'
    }
  },
  {
    id: 2,
    rating: 4,
    title: 'Good but could be better',
    content: 'Overall a good product with solid build quality. The features are nice but the user interface could be more intuitive. Still happy with the purchase.',
    date: '2024-01-18',
    verified: true,
    helpful: false,
    helpfulCount: 15,
    images: ['/placeholder.png'],
    pros: ['Good build quality', 'Nice features'],
    cons: ['User interface could be better'],
    reviewer: {
      name: 'Mike Chen',
      avatar: '/placeholder.png'
    }
  },
  {
    id: 3,
    rating: 3,
    title: 'Average experience',
    content: 'The product works as described but nothing exceptional. The price is reasonable for what you get. Shipping took longer than expected.',
    date: '2024-01-15',
    verified: false,
    helpful: false,
    helpfulCount: 8,
    images: [],
    pros: ['Reasonable price', 'Works as described'],
    cons: ['Slow shipping', 'Nothing exceptional'],
    reviewer: {
      name: 'Emily Davis',
      avatar: '/placeholder.png'
    }
  },
  {
    id: 4,
    rating: 5,
    title: 'Perfect for my needs!',
    content: 'This is exactly what I was looking for. The quality is amazing and the price is very reasonable. I would definitely recommend this to others.',
    date: '2024-01-12',
    verified: true,
    helpful: false,
    helpfulCount: 31,
    images: ['/placeholder.png', '/placeholder.png', '/placeholder.png'],
    pros: ['Perfect size', 'Great quality', 'Reasonable price'],
    cons: ['None'],
    reviewer: {
      name: 'Robert Wilson',
      avatar: '/placeholder.png'
    }
  },
  {
    id: 5,
    rating: 2,
    title: 'Disappointed with quality',
    content: 'The product arrived with some defects and the materials feel cheap. Customer service was responsive but the overall experience was disappointing.',
    date: '2024-01-10',
    verified: true,
    helpful: false,
    helpfulCount: 12,
    images: ['/placeholder.png'],
    pros: ['Responsive customer service'],
    cons: ['Poor quality', 'Defective on arrival', 'Cheap materials'],
    reviewer: {
      name: 'Lisa Anderson',
      avatar: '/placeholder.png'
    }
  }
])

// Computed properties
const totalReviews = computed(() => reviews.value.length)

const verifiedReviews = computed(() => 
  reviews.value.filter(review => review.verified).length
)

const withPhotosReviews = computed(() => 
  reviews.value.filter(review => review.images && review.images.length > 0).length
)

const averageRating = computed(() => {
  if (reviews.value.length === 0) return 0
  const total = reviews.value.reduce((sum, review) => sum + review.rating, 0)
  return total / reviews.value.length
})

const filteredReviews = computed(() => {
  let filtered = reviews.value

  // Apply search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(review =>
      review.title.toLowerCase().includes(query) ||
      review.content.toLowerCase().includes(query) ||
      review.reviewer.name.toLowerCase().includes(query)
    )
  }

  // Apply filter
  if (filterBy.value !== 'all') {
    if (filterBy.value === 'verified') {
      filtered = filtered.filter(review => review.verified)
    } else if (filterBy.value === 'with-photos') {
      filtered = filtered.filter(review => review.images && review.images.length > 0)
    } else {
      filtered = filtered.filter(review => review.rating === parseInt(filterBy.value))
    }
  }

  // Apply sorting
  filtered.sort((a, b) => {
    switch (sortBy.value) {
      case 'recent':
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case 'helpful':
        return b.helpfulCount - a.helpfulCount
      case 'rating-high':
        return b.rating - a.rating
      case 'rating-low':
        return a.rating - b.rating
      case 'verified':
        return (b.verified ? 1 : 0) - (a.verified ? 1 : 0)
      default:
        return 0
    }
  })

  return filtered
})

// Methods
function getRatingCount(rating: number) {
  return reviews.value.filter(review => review.rating === rating).length
}

function getRatingPercentage(rating: number) {
  if (reviews.value.length === 0) return 0
  return (getRatingCount(rating) / reviews.value.length) * 100
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = '/placeholder.png'
}

function writeReview() {
  showReviewModal.value = true
}

function closeReviewModal() {
  showReviewModal.value = false
  newReview.value = { rating: 0, title: '', content: '' }
  prosInput.value = ''
  consInput.value = ''
}

async function submitReview() {
  if (newReview.value.rating === 0) {
    alert('Please select a rating')
    return
  }

  isSubmitting.value = true

  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const review = {
      id: reviews.value.length + 1,
      rating: newReview.value.rating,
      title: newReview.value.title,
      content: newReview.value.content,
      date: new Date().toISOString().split('T')[0] || '',
      verified: false,
      helpful: false,
      helpfulCount: 0,
      images: [],
      pros: prosInput.value ? prosInput.value.split(',').map((p: string) => p.trim()).filter((p: string) => p) : [],
      cons: consInput.value ? consInput.value.split(',').map((c: string) => c.trim()).filter((c: string) => c) : [],
      reviewer: {
        name: 'Current User',
        avatar: '/placeholder.png'
      }
    }

    reviews.value.unshift(review)
    closeReviewModal()
    alert('Review submitted successfully!')
  } catch (error) {
    console.error('Failed to submit review:', error)
    alert('Failed to submit review. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}

function markHelpful(review: any) {
  if (review.helpful) {
    review.helpful = false
    review.helpfulCount--
  } else {
    review.helpful = true
    review.helpfulCount++
  }
}

function reportReview(review: any) {
  if (confirm('Are you sure you want to report this review?')) {
    alert('Review reported. Our team will review it shortly.')
  }
}

function viewImage(image: string) {
  // In a real app, this would open an image viewer
  console.log('View image:', image)
}

onMounted(() => {
  // Load reviews from API
  console.log('Reviews page loaded')
})
</script>

<style scoped>
.reviews-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 20px;
}

.reviews-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Header */
.reviews-header {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  margin: 0;
}

/* Stats Overview */
.stats-overview {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
}

.main-stats {
  flex: 1;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  gap: 32px;
}

.average-rating {
  text-align: center;
}

.rating-number {
  font-size: 48px;
  font-weight: 700;
  color: #000;
  line-height: 1;
  margin-bottom: 8px;
}

.rating-stars {
  margin-bottom: 8px;
}

.total-reviews {
  font-size: 14px;
  color: #666;
}

.rating-distribution {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.rating-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.star-label {
  font-size: 14px;
  color: #666;
  width: 50px;
}

.bar-container {
  flex: 1;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: #fbbf24;
  transition: width 0.3s ease;
}

.star-count {
  font-size: 14px;
  color: #666;
  width: 30px;
  text-align: right;
}

.side-stats {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  min-width: 200px;
}

.stat-icon {
  width: 48px;
  height: 48px;
  background: #f0f0f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}

.stat-content h3 {
  font-size: 24px;
  font-weight: 700;
  color: #000;
  margin: 0 0 4px 0;
}

.stat-content p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* Search Section */
.search-section {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.search-bar {
  flex: 1;
  background: #fff;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.search-icon {
  color: #666;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  color: #000;
}

.search-input::placeholder {
  color: #999;
}

.filter-controls {
  display: flex;
  gap: 12px;
}

.sort-select,
.filter-select {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background: #fff;
  cursor: pointer;
}

/* Reviews Content */
.reviews-content {
  min-height: 400px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #666;
}

.empty-icon {
  margin-bottom: 24px;
  color: #ccc;
}

.empty-state h3 {
  font-size: 24px;
  color: #000;
  margin: 0 0 8px 0;
}

.empty-state p {
  font-size: 16px;
  margin: 0 0 24px 0;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Review Card */
.review-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.reviewer-info {
  display: flex;
  gap: 12px;
}

.reviewer-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.reviewer-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.reviewer-details {
  flex: 1;
}

.reviewer-name {
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 4px 0;
}

.review-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #666;
}

.verified-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #10b981;
  font-weight: 500;
}

.review-actions {
  display: flex;
  gap: 8px;
}

.review-actions button.active {
  color: #10b981;
}

.review-content {
  margin-bottom: 16px;
}

.review-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.review-text {
  font-size: 15px;
  line-height: 1.6;
  color: #333;
  margin: 0 0 16px 0;
}

.review-images {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.review-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.review-image:hover {
  transform: scale(1.05);
}

.review-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.review-pros-cons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.pros h4,
.cons h4 {
  font-size: 14px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.pros h4 {
  color: #10b981;
}

.cons h4 {
  color: #ef4444;
}

.pros ul,
.cons ul {
  margin: 0;
  padding-left: 20px;
}

.pros li,
.cons li {
  font-size: 14px;
  color: #666;
  margin-bottom: 4px;
}

.review-response {
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border-left: 4px solid #3b82f6;
}

.response-header {
  margin-bottom: 12px;
}

.response-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.response-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
}

.response-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.response-info h4 {
  font-size: 14px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.response-date {
  font-size: 12px;
  color: #666;
}

.response-content {
  font-size: 14px;
  color: #333;
  margin: 0;
}

/* Star Rating */
.star-rating {
  display: inline-flex;
  gap: 2px;
}

.star {
  color: #d1d5db;
  cursor: pointer;
  transition: color 0.2s ease;
}

.star.full {
  color: #fbbf24;
}

.star.half {
  color: #fbbf24;
}

.star:hover {
  color: #fbbf24;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.review-modal {
  max-width: 600px;
  width: 100%;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 24px 0 24px;
  margin-bottom: 24px;
}

.modal-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 4px;
}

.close-button:hover {
  color: #000;
}

.review-form {
  padding: 0 24px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  color: #000;
}

.form-group input,
.form-group textarea {
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .reviews-page {
    padding: 16px;
  }
  
  .reviews-header {
    padding: 20px;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .stats-overview {
    flex-direction: column;
  }
  
  .main-stats {
    flex-direction: column;
    gap: 24px;
  }
  
  .search-section {
    flex-direction: column;
  }
  
  .filter-controls {
    flex-direction: column;
  }
  
  .review-header {
    flex-direction: column;
    gap: 16px;
  }
  
  .review-actions {
    width: 100%;
    justify-content: flex-start;
  }
  
  .review-pros-cons {
    grid-template-columns: 1fr;
  }
  
  .review-images {
    flex-wrap: wrap;
  }
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .dark .reviews-page {
    background: #121212;
  }
  
  .dark .reviews-header,
  .dark .main-stats,
  .dark .stat-card,
  .dark .search-bar,
  .dark .review-card,
  .dark .modal-content {
    background: #1e1e1e;
    border-color: #333;
  }
  
  .dark .page-title,
  .dark .rating-number,
  .dark .stat-content h3,
  .dark .reviewer-name,
  .dark .review-title,
  .dark .modal-header h2,
  .dark .form-group label {
    color: #fff;
  }
  
  .dark .search-input,
  .dark .search-input::placeholder,
  .dark .stat-content p,
  .dark .total-reviews,
  .dark .star-label,
  .dark .star-count,
  .dark .review-meta,
  .dark .review-text,
  .dark .response-content {
    color: #ccc;
  }
  
  .dark .search-input {
    color: #fff;
  }
  
  .dark .sort-select,
  .dark .filter-select {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .form-group input,
  .dark .form-group textarea {
    background: #2a2a2a;
    border-color: #444;
    color: #fff;
  }
  
  .dark .review-response {
    background: #2a2a2a;
  }
}
</style>
