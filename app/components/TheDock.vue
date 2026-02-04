<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, defineComponent, h, type PropType } from 'vue';
import { useMotionValue, useSpring, useTransform } from 'motion-v';

export type SpringOptions = NonNullable<Parameters<typeof useSpring>[1]>;

export type DockItemData = {
  icon: unknown;
  label: unknown;
  onClick: () => void;
  className?: string;
  link?: string;
  badge?: number | string;
};

const DockLabel = defineComponent({
  name: 'DockLabel',
  props: {
    className: { type: String, default: '' },
    isHovered: { type: Object as PropType<ReturnType<typeof useMotionValue<number>>>, required: true }
  },
  setup(props, { slots }) {
    const isVisible = ref(false);
    let unsubscribe: (() => void) | null = null;
    onMounted(() => {
      unsubscribe = props.isHovered.on('change', (latest: number) => { isVisible.value = latest === 1; });
    });
    onUnmounted(() => { if (unsubscribe) unsubscribe(); });
    
    return () => h(
      'div',
      {
        class: `${props.className} absolute -top-10 left-1/2 w-fit whitespace-pre rounded-md border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-2 py-0.5 text-xs text-gray-700 dark:text-gray-300 shadow-sm transition-all duration-200 z-50`,
        style: { transform: 'translateX(-50%)', opacity: isVisible.value ? 1 : 0, visibility: isVisible.value ? 'visible' : 'hidden' }
      },
      slots.default?.()
    );
  }
});

const DockIcon = defineComponent({
  name: 'DockIcon',
  props: { className: { type: String, default: '' } },
  setup(props, { slots }) {
    return () => h('div', { class: `flex items-center justify-center w-full h-full ${props.className}` }, slots.default?.());
  }
});

const DockItem = defineComponent({
  name: 'DockItem',
  props: {
    className: { type: String, default: '' },
    onClick: { type: Function as PropType<() => void>, default: () => {} },
    mouseX: { type: Object as PropType<ReturnType<typeof useMotionValue<number>>>, required: true },
    spring: { type: Object as PropType<SpringOptions>, required: true },
    distance: { type: Number, required: true },
    baseItemSize: { type: Number, required: true },
    magnification: { type: Number, required: true },
    item: { type: Object as PropType<DockItemData>, required: true }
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
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        props.onClick();
      }
    };

    return () => {
        const icon = typeof props.item.icon === 'function' ? (props.item.icon as any)() : props.item.icon;
        const label = typeof props.item.label === 'function' ? (props.item.label as any)() : props.item.label;
        const badge = props.item.badge;
        const showBadge = badge !== undefined && (typeof badge === 'string' || badge > 0);

        return h(
        'div',
        {
            ref: itemRef,
            style: { width: currentSize.value + 'px', height: currentSize.value + 'px' },
            onMouseenter: handleHoverStart,
            onMouseleave: handleHoverEnd,
            onClick: props.onClick,
            onKeydown: handleKeyDown,
            class: `relative cursor-pointer inline-flex items-center justify-center rounded-full bg-gray-50 border-gray-200 border shadow-sm hover:shadow-md transition-shadow dark:bg-gray-800 dark:border-gray-700 ${props.className}`,
            role: 'button',
            tabindex: 0
        },
        [
            h(resolveComponent('el-badge'), { 
                value: badge,
                hidden: !showBadge,
                class: 'flex items-center justify-center w-full h-full'
            }, () => [
              h(DockIcon, {}, () => [icon])
            ]),
            h(DockLabel, { isHovered: isHovered }, () => [label])
        ]
        );
    }
  }
});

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
  <div :style="{ height: currentHeight + 'px', scrollbarWidth: 'none' }" class="fixed bottom-[max(0px,calc(env(safe-area-inset-bottom,0px)-10px))] left-1/2 -translate-x-1/2 z-50 pointer-events-none flex items-center justify-center">
    <div
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
      :class="`${props.className} pointer-events-auto flex items-end w-fit gap-4 rounded-2xl border-neutral-200 dark:border-slate-800 border bg-white/80 dark:bg-slate-900/80 backdrop-blur-md pb-2 px-4 shadow-lg`"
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

<style scoped>
/* Ensure dock is above other content */
</style>
