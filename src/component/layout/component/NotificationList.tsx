import { Notification as NotificationIconSax } from 'iconsax-react'
import { NotAvailable } from '@/component/general/TextDefault'
import IconBase from '@/component/general/IconBase'

const NotificationList = () => {
    return (
        <>
            <li
                className="dropdown me-3 d-sm-block d-none"
                id="read-notification">
                <a
                    href="#"
                    className="btn btn-link px-0 text-tint-100 dropdown-toggle hide-arrow"
                    role="button"
                    id="dropdownMenuNotification"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-haspopup="true"
                    aria-expanded="false"
                    onClick={() => {}}>
                    <IconBase
                        icon={NotificationIconSax}
                        variant="Bulk"
                        size={24}
                    />
                    <div className="badge header-bell-badge badge-tint-300 badge-new-notification"></div>
                </a>
                <div
                    className="dropdown-menu topbar-dropdown-menu notification-dropdown-menu pt-3 pb-1"
                    id="global-notification"
                    aria-labelledby="dropdownMenuNotification">
                    <h6 className="fw-500 d-flex justify-content-between align-items-center mb-3 px-3">
                        Notification
                        <div className="d-flex align-align-items-center gap-2">
                            <span className="cursor-pointer" onClick={() => {}}>
                                <i className="bi bi-arrow-repeat fs-20 fw-500 text-neutral-400"></i>
                            </span>

                            {/*{!isEmpty(__notification) ? (*/}
                            {/*   <div className="dropdown">*/}
                            {/*      <a*/}
                            {/*         href="#"*/}
                            {/*         className="dropdown-toggle hide-arrow"*/}
                            {/*         role="button"*/}
                            {/*         id="show-mark-all-read"*/}
                            {/*         data-bs-toggle="dropdown"*/}
                            {/*         // data-bs-auto-close="outside"*/}
                            {/*         aria-haspopup="true"*/}
                            {/*         aria-expanded="false">*/}
                            {/*         <Icon.MoreVertical*/}
                            {/*            className="text-neutral-400"*/}
                            {/*            size={18}*/}
                            {/*         />*/}
                            {/*      </a>*/}

                            {/*      <div*/}
                            {/*         className="dropdown-menu dropdown-menu-right shadow p-2"*/}
                            {/*         aria-labelledby="show-mark-all-read">*/}
                            {/*         <a*/}
                            {/*            className={[*/}
                            {/*               'dropdown-item cursor-pointer px-2',*/}
                            {/*               isEmpty(__notification) ||*/}
                            {/*               __isLoadingNotification*/}
                            {/*                  ? 'disabled'*/}
                            {/*                  : '',*/}
                            {/*            ].join(' ')}*/}
                            {/*            onClick={() => {*/}
                            {/*               const dataIds = __notification*/}
                            {/*                  ?.filter(*/}
                            {/*                     (id) => id.readTime === null,*/}
                            {/*                  )*/}
                            {/*                  ?.map((obj) => obj.id)*/}
                            {/*               __action.readNotification(dataIds)*/}
                            {/*            }}>*/}
                            {/*            <Icon.Check size={18} className="me-2" />*/}
                            {/*            Mark all as read*/}
                            {/*         </a>*/}
                            {/*      </div>*/}
                            {/*   </div>*/}
                            {/*) : null}*/}
                        </div>
                    </h6>

                    {/*{__isLoadingNotification ? (*/}
                    {/*   <Loading className="pb-5" />*/}
                    {/*) : !isEmpty(__notification) ? (*/}
                    {/*   <ul className="max-h-dropdown-400 list-group rounded-0">*/}
                    {/*      {__notification?.map((vm, index) => {*/}
                    {/*         const title = vm.title.split(' ')*/}
                    {/*         const dataTitle = `${title[0]} ${title[1]}`*/}

                    {/*         return (*/}
                    {/*            <li*/}
                    {/*               key={index}*/}
                    {/*               className={`list-group-item border-0 ${*/}
                    {/*                  !isEmpty(vm.readTime)*/}
                    {/*                     ? 'border-bottom border-neutral-500'*/}
                    {/*                     : 'cursor-pointer border-bottom-notification'*/}
                    {/*               } py-2 px-3`}*/}
                    {/*               onClick={*/}
                    {/*                  isEmpty(vm.readTime)*/}
                    {/*                     ? () =>*/}
                    {/*                          __action.readNotification(vm.id)*/}
                    {/*                     : () => {}*/}
                    {/*               }>*/}
                    {/*               <AvatarInTable*/}
                    {/*                  title={dataTitle}*/}
                    {/*                  classNameTitle="fs-14 fw-500"*/}
                    {/*                  classNameImg="avatar-32 align-self-start"*/}
                    {/*                  content={*/}
                    {/*                     <>*/}
                    {/*                        <div className="d-flex align-items-center justify-content-between gap-2">*/}
                    {/*                           <p className="w-100 fs-13 text-neutral-300 my-1">*/}
                    {/*                              {vm.message}*/}
                    {/*                           </p>*/}
                    {/*                           {isEmpty(vm.readTime) ? (*/}
                    {/*                              <div className="w-auto">*/}
                    {/*                                 <span className="circle-10 bg-danger-200"></span>*/}
                    {/*                              </div>*/}
                    {/*                           ) : null}*/}
                    {/*                        </div>*/}
                    {/*                        <p className="fs-12 text-neutral-400 mb-0">*/}
                    {/*                           {!isEmpty(vm.date)*/}
                    {/*                              ? moment(*/}
                    {/*                                   vm.date,*/}
                    {/*                                   'DD MMM YYYY HH:mm',*/}
                    {/*                                ).format(*/}
                    {/*                                   'DD MMM YYYY HH:mm',*/}
                    {/*                                )*/}
                    {/*                              : '-'}*/}
                    {/*                        </p>*/}
                    {/*                     </>*/}
                    {/*                  }*/}
                    {/*               />*/}
                    {/*            </li>*/}
                    {/*         )*/}
                    {/*      })}*/}

                    {/*      {__notification.length && !__isLastPage ? (*/}
                    {/*         <button*/}
                    {/*            className="btn btn-transparent border-0"*/}
                    {/*            disabled={__isLoadingPage}*/}
                    {/*            onClick={__action.paginationNotif}>*/}
                    {/*            {__isLoadingPage*/}
                    {/*               ? 'Please wait...'*/}
                    {/*               : 'Load More'}*/}
                    {/*         </button>*/}
                    {/*      ) : null}*/}
                    {/*   </ul>*/}
                    {/*) : (*/}
                    {/*   <NotAvailable className="pb-5" />*/}
                    {/*)}*/}
                    <NotAvailable className="pb-5" />
                </div>
            </li>
        </>
    )
}

export default NotificationList
