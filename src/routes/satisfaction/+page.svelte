<script lang="ts">
	import IconScore1 from '$lib/assets/icon/score1.svg';
	import IconScore2 from '$lib/assets/icon/score2.svg';
	import IconScore3 from '$lib/assets/icon/score3.svg';
	import IconScore4 from '$lib/assets/icon/score4.svg';
	import IconScore5 from '$lib/assets/icon/score5.svg';
	import Done from '$lib/assets/icon/done.svg';
	import { m } from '$lib/paraglide/messages.js';
	import { writable } from 'svelte/store';
	import Textarea from '$lib/components/Textarea.svelte';

	const satisfactionScoreList = [
		{
			image: IconScore1,
			label: m['page_satisfaction.section_rate.score1'](),
			score: 1
		},
		{
			image: IconScore2,
			label: m['page_satisfaction.section_rate.score2'](),
			score: 2
		},
		{
			image: IconScore3,
			label: m['page_satisfaction.section_rate.score3'](),
			score: 3
		},
		{
			image: IconScore4,
			label: m['page_satisfaction.section_rate.score4'](),
			score: 4
		},
		{
			image: IconScore5,
			label: m['page_satisfaction.section_rate.score5'](),
			score: 5
		}
	];

	const section = writable('rate');
	let selectedScore = { label: '', score: 0 };
	let comment = '';
	let errorMsg: string[] = [];

	const selectScore = (satisfactionScore: { label: string; score: number }) => {
		selectedScore = satisfactionScore;
	};

	const handleSubmit = async () => {
		errorMsg = [];
		if (!selectedScore.score) {
			errorMsg.push(m['page_satisfaction.section_rate.error_message_rate']());
			return;
		}
		section.set('done');
	};
</script>

<svelte:head>
	<title>{m.title_satisfaction()}</title>
</svelte:head>

<div class="satisfaction-page">
	{#if $section == 'rate'}
		<div class="rate-satisfaction">
			<div class="title">
				{m['page_satisfaction.section_rate.title']()}
			</div>
			<div class="satisfaction-score-wrapper">
				{#each satisfactionScoreList as satisfactionScore}
					<div
						class="satisfaction-score"
						aria-hidden="true"
						on:click={() => selectScore(satisfactionScore)}
					>
						<img src={satisfactionScore.image} alt={satisfactionScore.label} width="40" />

						<div
							class={`satisfaction-score-label ${satisfactionScore.score == selectedScore.score ? 'satisfaction-score-label-active' : ''}`}
						>
							{satisfactionScore.label}
						</div>
					</div>
				{/each}
			</div>

			<div class="comment">
				<Textarea
					id="comment"
					class="relative"
					label={m['page_satisfaction.section_rate.label_comment']()}
					bind:value={comment}
					placeholder={m['page_satisfaction.section_rate.placeholder_comment']()}
					rows={5}
					isMaxlength={true}
					maxlength={100}
				/>

				<div class="flex items-center justify-center">
					<button class="btn-submit" on:click={handleSubmit}>
						{m['page_satisfaction.section_rate.btn_submit']()}
					</button>
				</div>

				{#each errorMsg as msg}
					<div class="text-center text-xs text-[#FF0000]">{msg}</div>
				{/each}
			</div>
		</div>
	{:else if $section == 'done'}
		<div class="done-satisfaction">
			<img src={Done} alt={'Done'} width="100" />

			<div class="title">
				{m['page_satisfaction.section_done.heading_text']()}
			</div>
			<p class="desc">{m['page_satisfaction.section_done.desc_text']()}</p>
		</div>
	{/if}
</div>

<style>
	@reference "tailwindcss";

	.satisfaction-page .rate-satisfaction .title {
		@apply mt-[30px] mb-[30px] flex items-center justify-center text-lg font-bold;
	}
	.satisfaction-page .rate-satisfaction .satisfaction-score-wrapper {
		@apply flex justify-around;
	}
	.satisfaction-page .rate-satisfaction .satisfaction-score {
		@apply flex cursor-pointer flex-col items-center;
	}
	.satisfaction-page .rate-satisfaction .satisfaction-score .satisfaction-score-label {
		@apply mt-[12px] w-[50px] rounded-xl bg-[#F2F2F2] p-1 text-center text-xs text-[#5D5D5D];
	}
	.satisfaction-page .rate-satisfaction .satisfaction-score .satisfaction-score-label-active {
		@apply bg-[var(--bg-color-satisfaction-score-label-active)] p-1 text-[var(--text-color-satisfaction-score-label-active)] drop-shadow-md;
	}
	.satisfaction-page .rate-satisfaction .comment {
		@apply mt-[24px] space-y-2;
	}

	.satisfaction-page .btn-submit {
		@apply relative flex min-w-[130px] justify-center rounded-full bg-gradient-to-b from-[var(--bg-color-btn-submit-from)] to-[var(--bg-color-btn-submit-to)] px-[24px] py-[10px] text-center text-[var(--text-color-btn-submit)];
	}

	.satisfaction-page .done-satisfaction {
		@apply absolute top-1/2 left-1/2 flex h-full w-full -translate-x-1/2 -translate-y-1/2 transform flex-col items-center justify-center p-[20px];
	}

	@media (max-width: 380px) {
		.satisfaction-page .done-satisfaction .title {
			@apply !text-[18px];
		}
	}

	.satisfaction-page .done-satisfaction .title {
		@apply mt-7 mb-1 text-center text-lg font-bold;
	}
	.satisfaction-page .done-satisfaction .desc {
		@apply text-center text-sm whitespace-pre-line;
	}
</style>
