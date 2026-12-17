import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { COLLEGE_INFO, FAQ_ITEMS, ROUTE_STEPS } from '../data/departmentData';

export default function StudentHubFaq({ activeRole, onUnlockEasterEgg }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="student-hub"
      aria-labelledby="hub-heading"
      className="mx-auto max-w-7xl border-t border-subtle px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
        </p>
        <h2
          id="hub-heading"
          className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Полезные ссылки, контакты и ответы без воды
        </h2>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <SpotlightCard
          spotColor="rgba(59, 130, 246, 0.16)"
          className={`p-6 lg:col-span-7 ${
            activeRole === 'student' ? 'ring-1 ring-inset ring-brand/60' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-brand">
              ● БЫСТРЫЙ ПУЛЬТ СТУДЕНТА СМК
            </span>
            <span className="font-mono text-[11px] text-muted">2 клика с телефона</span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={COLLEGE_INFO.links.schedule}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-subtle bg-canvas/80 p-4 transition-colors hover:border-strong hover:bg-elevated"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Портал и расписание</p>
                <p className="mt-0.5 text-xs text-secondary">stavmk.ru/student</p>
              </div>
              <ExternalLink className="h-4 w-4 text-muted group-hover:text-ink" />
            </a>

            <a
              href={COLLEGE_INFO.links.apply}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-subtle bg-canvas/80 p-4 transition-colors hover:border-strong hover:bg-elevated"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Подать заявку в СМК</p>
                <p className="mt-0.5 text-xs text-secondary">Онлайн-приёмная</p>
              </div>
              <ExternalLink className="h-4 w-4 text-muted group-hover:text-ink" />
            </a>

            <a
              href={COLLEGE_INFO.links.vk}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-subtle bg-canvas/80 p-4 transition-colors hover:border-strong hover:bg-elevated"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Сообщество СМК ВК</p>
                <p className="mt-0.5 text-xs text-secondary">Новости, фото и ивенты</p>
              </div>
              <ExternalLink className="h-4 w-4 text-muted group-hover:text-ink" />
            </a>

            <button
              type="button"
              onClick={onUnlockEasterEgg}
              className="group flex items-center justify-between rounded-xl border border-subtle bg-canvas/80 p-4 text-left transition-colors hover:border-brand hover:bg-elevated"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Таймер «Режим Сессии»</p>
                <p className="mt-0.5 text-xs text-secondary">Pomodoro + мини-консоль</p>
              </div>
              <Terminal className="h-4 w-4 text-brand" />
            </button>
          </div>
        </SpotlightCard>

        <SpotlightCard
          spotColor="rgba(16, 185, 129, 0.16)"
          className={`flex flex-col justify-between p-6 lg:col-span-5 ${
            activeRole === 'partner' ? 'ring-1 ring-inset ring-emerald-500/60' : ''
          }`}
        >
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-500">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              РАБОТОДАТЕЛЯМ И IT-КОМПАНИЯМ
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">
              Запустите проект или стажировку со студентами КИСиП
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Берём реальные задачи бизнеса в дипломные проекты и проектные спринты IThub
              Stavropol: веб-сервисы, AI-автоматизация аналитики и аудит ИБ.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-subtle pt-4">
            <a
              href={`mailto:${COLLEGE_INFO.email}?subject=Партнёрство с кафедрой ИСиП СМК`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-canvas transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Написать на кафедру
            </a>
            <a
              href={`tel:${COLLEGE_INFO.phoneHotline.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary hover:text-ink"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {COLLEGE_INFO.phoneHotline}
            </a>
          </div>
        </SpotlightCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-subtle bg-surface transition-colors hover:border-strong"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-ink sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-ink' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-subtle px-5 py-4 text-sm leading-relaxed text-secondary">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <SpotlightCard
          spotColor="rgba(245, 158, 11, 0.14)"
          className="flex flex-col justify-between p-6 lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
              <Compass className="h-4 w-4 text-amber-500" aria-hidden="true" />
              КАК ДОБРАТЬСЯ ЗА 3 ШАГА
            </div>
            <h3 className="mt-2 font-display text-lg font-semibold text-ink">
              IT-кластер: {COLLEGE_INFO.addressMain}
            </h3>

            <ol className="mt-5 space-y-4">
              {ROUTE_STEPS.map((item) => (
                <li key={item.step} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-subtle bg-elevated font-mono text-[11px] font-semibold text-ink">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-secondary">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 space-y-1.5 border-t border-subtle pt-4 text-xs text-secondary">
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
               Второй корпус (IThub): {COLLEGE_INFO.addressAlt}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Приёмная комиссия: {COLLEGE_INFO.phoneAdmissions} • {COLLEGE_INFO.phoneMobile}
            </p>
            <a
              href={COLLEGE_INFO.links.mainSite}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-mono text-xs font-medium text-brand hover:underline"
            >
              Официальный сайт stavmk.ru
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}