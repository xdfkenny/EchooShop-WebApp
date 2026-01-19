<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, defineComponent, h } from 'vue';
import { useMotionValue, useSpring, useTransform } from 'motion-v';

export type SpringOptions = NonNullable<Parameters<typeof useSpring>[1]>;

export type DockItemData = {
  icon: unknown;
  label: unknown;
  onClick: () => void;
  className?: string;
  link?: string; // Added link prop for Nuxt integration
};

export type DockProps = {
  items: DockItemData[];
  className?: string;
  distance?: number;
  panelHeight?: number;
  baseItemSize?: number;
  dockHeight?: number;
  magnification?: number;
  spring?: SpringOptions;
};

const props = withDefaults(defineProps<DockProps>(), {
  className: '',
  distance: 200,
  panelHeight: 64,
  baseItemSize: 50,
  dockHeight: 256,
  magnification: 70,
  spring: () => ({ mass: 0.1, stiffness: 150, damping: 12 })
});

const mouseX = useMotionValue(Infinity);
const isHovered = useMotionValue(0);
const currentHeight = ref(props.panelHeight);

const maxHeight = computed(() => props.panelHeight);

const heightRow = useTransform(isHovered, [0, 1], [props.panelHeight, maxHeight.value]);
const height = useSpring(heightRow, props.spring);

let unsubscribeHeight: (() => void) | null = null;

onMounted(() => {
  unsubscribeHeight = height.on('change', (latest: number) => {
    currentHeight.value = latest;
  });
});

onUnmounted(() => {
  if (unsubscribeHeight) {
    unsubscribeHeight();
  }
});

const handleMouseMove = (event: MouseEvent) => {
  isHovered.set(1);
  mouseX.set(event.pageX);
};

const handleMouseLeave = () => {
  isHovered.set(0);
  mouseX.set(Infinity);
};
</script>

<template>
  <div :style="{ height: currentHeight + 'px', scrollbarWidth: 'none' }" class="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex items-center justify-center">
    <div
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
      :class="`${props.className} pointer-events-auto flex items-end w-fit gap-4 rounded-2xl border-neutral-200 border bg-white/80 backdrop-blur-md pb-2 px-4 shadow-lg`"
      :style="{ height: props.panelHeight + 'px' }"
      role="toolbar"
      aria-label="Application dock"
    >
      <DockItem
        v-for="(item, index) in props.items"
        :key="index"
        :onClick="item.onClick"
        :className="item.className"
        :mouseX="mouseX"
        :spring="props.spring"
        :distance="props.distance"
        :magnification="props.magnification"
        :baseItemSize="props.baseItemSize"
        :item="item"
      />
    </div>
  </div>
</template>

<script lang="ts">
const DockItem = defineComponent({
  name: 'DockItem',
  props: {
    className: { type: String, default: '' },
    onClick: { type: Function, default: () => {} },
    mouseX: { type: Object as () => ReturnType<typeof useMotionValue<number>>, required: true },
    spring: { type: Object as () => SpringOptions, required: true },
    distance: { type: Number, required: true },
    baseItemSize: { type: Number, required: true },
    magnification: { type: Number, required: true },
    item: { type: Object as () => DockItemData, required: true }
  },
  setup(props) {
    const itemRef = ref<HTMLDivElement>();
    const isHovered = useMotionValue(0);
    const currentSize = ref(props.baseItemSize);

    const mouseDistance = useTransform(props.mouseX, (val: number) => {
      const rect = itemRef.value?.getBoundingClientRect() ?? { x: 0, width: props.baseItemSize };
      return val - rect.x - props.baseItemSize / 2;
    });

    const targetSize = useTransform(
      mouseDistance,
      [-props.distance, 0, props.distance],
      [props.baseItemSize, props.baseItemSize, props.baseItemSize]
    );
    const size = useSpring(targetSize, props.spring);

    let unsubscribeSize: (() => void) | null = null;
    onMounted(() => {
      unsubscribeSize = size.on('change', (latest: number) => { currentSize.value = latest; });
    });
    onUnmounted(() => { if (unsubscribeSize) unsubscribeSize(); });

    const handleHoverStart = () => isHovered.set(1);
    const handleHoverEnd = () => isHovered.set(0);

    return { itemRef, currentSize, isHovered, handleHoverStart, handleHoverEnd };
  },
  render() {
    const icon = typeof this.item.icon === 'function' ? this.item.icon() : this.item.icon;
    const label = typeof this.item.label === 'function' ? this.item.label() : this.item.label;

    return h(
      'div',
      {
        ref: 'itemRef',
        style: { width: this.currentSize + 'px', height: this.currentSize + 'px' },
        onMouseenter: this.handleHoverStart,
        onMouseleave: this.handleHoverEnd,
        onClick: this.onClick,
        class: `relative cursor-pointer inline-flex items-center justify-center rounded-full bg-gray-50 border-gray-200 border shadow-sm hover:shadow-md transition-shadow dark:bg-gray-800 dark:border-gray-700 ${this.className}`,
        role: 'button',
        tabindex: 0
      },
      [
        h(DockIcon, {}, () => [icon]),
        h(DockLabel, { isHovered: this.isHovered }, () => [label])
      ]
    );
  }
});

const DockLabel = defineComponent({
  name: 'DockLabel',
  props: {
    className: { type: String, default: '' },
    isHovered: { type: Object as () => ReturnType<typeof useMotionValue<number>>, required: true }
  },
  setup(props) {
    const isVisible = ref(false);
    let unsubscribe: (() => void) | null = null;
    onMounted(() => {
      unsubscribe = props.isHovered.on('change', (latest: number) => { isVisible.value = latest === 1; });
    });
    onUnmounted(() => { if (unsubscribe) unsubscribe(); });
    return { isVisible };
  },
  render() {
    return h(
      'div',
      {
        class: `${this.className} absolute -top-10 left-1/2 w-fit whitespace-pre rounded-md border border-gray-200 bg-white px-2 py-0.5 text-xs text-gray-700 shadow-sm transition-all duration-200 z-50`,
        style: { transform: 'translateX(-50%)', opacity: this.isVisible ? 1 : 0, visibility: this.isVisible ? 'visible' : 'hidden' }
      },
      this.$slots.default?.()
    );
  }
});

const DockIcon = defineComponent({
  name: 'DockIcon',
  props: { className: { type: String, default: '' } },
  render() {
    return h('div', { class: `flex items-center justify-center w-full h-full ${this.className}` }, this.$slots.default?.());
  }
});

export default defineComponent({
  name: 'TheDock',
  components: { DockItem }
});
</script>

<style scoped>
/* Ensure dock is above other content */
</style>
