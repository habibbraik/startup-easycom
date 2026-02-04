// "use client"
// import React, { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import MainTitlePages from '../mainTitlePages/MainTitlePages';
// import styles from './addAutomation.module.css';
// import { getAutomationInfo } from '@/actions/automations';
// import { useQueryAutomation } from '@/hooks/user-queries';
// import { useEditAutomation, useKeywords, useTriggers } from '@/hooks/use-automations';
// import { v4 } from 'uuid';
// import { useMutationDataState } from '@/hooks/use-mutation-data';
// import { Input } from '../ui/input';
// import { PencilIcon } from 'lucide-react';
// import Keywords from '../global/automations/trigger/keywords';

// const AddAutomation = ({id,automationId}) => {
//     const [automationState, setAutomationState] = useState(automationToggle);
//        const [toggleButton, setToggleButton] = useState(() => {
//     const saved = localStorage.getItem('toggleButton');
//     return saved === 'true'; // نحولها من string إلى boolean
//   });

//     const { types, onSetTrigger, onSaveTrigger, isPending } = useTriggers(automationId)
//     const { onValueChange, keyword, onKeyPress, deleteMutation } = useKeywords(automationId)
//     const { edit, enableEdit, inputRef, isPending:isPendingAu } = useEditAutomation(automationId)
//     const { latestVariable:latestVariableAu } = useMutationDataState(['update-automation'])
//     const { latestVariable } = useMutationDataState(['add-keyword'])
//     const { data ,  isLoading, isError } = useQueryAutomation(automationId)
//     const toggleSwitch = (id) => {
//         setAutomationState((prev) =>
//             prev.map((task) =>
//                 task.id === id ? { ...task, state: !task.state } : task
//             )
//         );
//     };

//     const [selectedPostLink, setSelectedPostLink] = useState(null);

//     const router = useRouter();

//     const navigateToAddPostLink = (divNumber) => {
//         router.push(`/addPostLink?div=${divNumber}`);
//     };

//     // Check which div was selected and load the correct state
//     useEffect(() => {
//         const storedCard3 = JSON.parse(localStorage.getItem("selectedCard3"));
//         setSelectedPostLink(storedCard3 || null);
//     }, []);

//      if (isLoading) return <p>Loading...</p>;
//   if (isError)   return <p>Failed to load automation.</p>;

//   // هون data.data مُضمونة إنها موجودة
//   const { name, keywords } = data?.data;

//   // حفظ القيمة في localStorage كلما تغيّرت
//   useEffect(() => {
//     localStorage.setItem('toggleButton', toggleButton);
//   }, [toggleButton]);

//     return (
//         <div className={styles.addAutomation}>
//             <form action="">
//                 <div className={styles.headerSaveAutomation}>
//                     <MainTitlePages title={'add product'} />
//                     <button type='submit'>save</button>
//                 </div>

//                 <div className={styles.contentFormAddAutomation}>

//                     <div className={styles.fieldsAutomationAdd}>
//                         <div>
//                             <h1>name of automation</h1>

//                             <span className="flex gap-x-3 items-center min-w-0">
//                                       {edit ? (
//                                         // <Input

//                                         //   className="bg-transparent h-auto outline-none text-base border-none p-0"
//                                         // />
//                                                                     <Input type="text" id='inputAutomationNameAdd' defaultValue={name} className={styles.inputAutomationNameAdd} ref={inputRef} placeholder={isPendingAu ? latestVariableAu.variables : 'Add a new name'} />
//                                       ) : (
//                                         <p className="text-[#9B9CA0] truncate text-lg pt-4 px-5" >
//                                           {latestVariableAu?.variables
//                                             ? latestVariableAu?.variables.name
//                                             : name}
//                                         </p>
//                                       )}
//                                       {edit ? (
//                                         <></>
//                                       ) : (
//                                         <span
//                                           className="cursor-pointer hover:opacity-75 pt-4 duration-100 transition flex-shrink-0 mr-4"
//                                           onClick={enableEdit}
//                                         >
//                                           <PencilIcon size={14} />
//                                         </span>
//                                       )}
//                                     </span>
//                         </div>
//                         <div className={styles.nameOfAutomationToggle}>
//                             {automationState.map((item) => (
//                                 <div key={item.id} className={styles.nameOfAutomationEachToggle}>
//                                     <p>{item.title}</p>
//                                     <button
//                                         type='button'
//                                         onClick={() => {toggleSwitch(item.id)
//                                             onSetTrigger(item.type)
//                                         }
//                                         }
//                                         className={`${styles['toggle-btn']} ${item.state ? styles.active : ""}`}
//                                     >
//                                         <div className={`${styles['toggle-thumb']} ${item.state ? styles.active : ""}`}></div>
//                                     </button>
//                                 </div>
//                             ))}
//                         </div>
//                         <button type='button' onClick={()=> setToggleButton(true)} id='addKeywordBtn' className={styles.addKeywordBtn}>add Trigger</button>
//                     </div>

//                     {toggleButton && <div className={styles['vertical-line-container']}>
//                         <div className={styles['vertical-line-balls']}>
//                             <span></span>
//                         </div>
//                         <div className={styles['vertical-line']}></div>
//                         <div className={styles['vertical-line-balls-bottom']}>
//                             <span></span>
//                         </div>
//                     </div>}

//                       {toggleButton && <div className={styles.fieldsAutomationAdd}>
//                         <div className={styles.headerKeywordsField}>
//                             <h1>add keyword</h1>
//                             <div className={styles.addKeywordsInput}>
//                                 <Input type="text" placeholder='add keyword' value={keyword} onChange={onValueChange} id='addKeywordField' className={styles.addKeywordField} />
//                                 <button type='button' id='addKeywordBtn' className={`${styles.addKeywordBtn} ${styles.addKeywordBtnSecondary}`} onClick={onKeyPress}>add</button>
//                             </div>
//                         </div>
//                       <div className={styles.keywordsList}>
//                             {data?.data?.keywords &&
//           data?.data?.keywords.length > 0 ? (
//                                 <div className={styles.listKeywordsExist}>
//                                     {
//           data?.data?.keywords.map(
//             (word) =>
//               word.id !== latestVariable?.variables?.id && (
//                                         <span key={word?.id}>{word?.word}</span>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <span>No Keywords</span>
//                             )}
//                              {/* {latestVariable && latestVariable?.status === 'pending' && (
//           <div className="bg-background-red flex items-center gap-x-2 capitalize text-text-secondary py-1 px-4 rounded-full">
//             {latestVariable?.variables?.keyword}
//           </div>
//         )} */}
//                         </div>
//                         <button type='button' id='addKeywordBtn' className={styles.addKeywordBtn}>add answer</button>
//                     </div>}

//                     {/* <div className={styles['vertical-line-container']}>
//                         <div className={styles['vertical-line-balls']}>
//                             <span></span>
//                         </div>
//                         <div className={styles['vertical-line']}></div>
//                         <div className={styles['vertical-line-balls-bottom']}>
//                             <span></span>
//                         </div>
//                     </div> */}

//                     {/* <div className={styles.fieldsAutomationAdd}>
//                         <div className={styles.headerKeywordsField}>
//                             <h1>add answers</h1>
//                             <div className={styles.addKeywordsInput}>
//                                 <input type="text" placeholder='add answer' id='addKeywordField' className={styles.addKeywordField} />
//                                 <button type='button' id='addKeywordBtn' className={`${styles.addKeywordBtn} ${styles.addKeywordBtnSecondary}`}>add</button>
//                             </div>
//                         </div>
//                         <div className={styles.keywordsList}>
//                             {answers.length > 0 ? (
//                                 <div className={styles.listAnswersExist}>
//                                     {answers.map((item, index) => (
//                                         <span key={index}>{item}</span>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <span>No Keywords</span>
//                             )}
//                         </div>
//                         <button type='button' id='addKeywordBtn' className={styles.addKeywordBtn}>add answer</button>
//                     </div> */}

//                     {/* <div className={styles['vertical-line-container']}>
//                         <div className={styles['vertical-line-balls']}>
//                             <span></span>
//                         </div>
//                         <div className={styles['vertical-line']}></div>
//                         <div className={styles['vertical-line-balls-bottom']}>
//                             <span></span>
//                         </div>
//                     </div> */}

//                     {/* <div className={styles.fieldsAutomationAdd}>
//                         <div className={styles['product-post-automation']} onClick={() => navigateToAddPostLink(3)}>
//                             {selectedPostLink ? (
//                                 <div className={styles.contentPostLinkAddCard}>
//                                     <div className={styles.cardSelectedLinked} key={selectedPostLink.id}>
//                                         <div className={styles.cardSelectedLinkedHeader}>
//                                             <p>{selectedPostLink.desc}</p>
//                                             <span>{selectedPostLink.createdAt}</span>
//                                         </div>
//                                         <div className={styles.middleCardSelectedLinked}>
//                                             <img src={selectedPostLink.img} alt="" />
//                                             <div className={styles.twoImgsMiddleCardSelectedLinked}>
//                                                 <img src={selectedPostLink.img1} alt="" />
//                                                 <img src={selectedPostLink.img2} alt="" />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             ) : (
//                                 <div className={styles.addPostLinkEmpty}>
//                                     <img src="/general/addPostLink.png" alt="addPostLink" />
//                                     <p>add post link</p>
//                                 </div>
//                             )}
//                         </div>
//                         <button type='button' id='addKeywordBtn' className={styles.addKeywordBtn}>add post link</button>
//                     </div> */}

//                 </div>
//             </form>
//         </div>
//     )
// }

// export default AddAutomation

// const automationToggle = [
//     {
//         id: v4(),
//         title: 'user comment in my post',
//         state: true,
//         type: 'COMMENT',
//     },
//     {
//         id: v4(),
//         title: 'user send me a DM with a keyword',
//         state: true,
//         type: 'DM',
//     }
// ]

// const keywords = [
//     'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey',
// ]

// // const answers = [
// //     'yes this is the perfect products', 'awesome', 'jfaksdfjadkf fakfjefj aifahgei hgdkafjgwoei ga gaef ag fajkdfjawef fkadfjaweif a'
// // ]



"use client"
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MainTitlePages from '../mainTitlePages/MainTitlePages';
import styles from './addAutomation.module.css';
import { getAutomationInfo } from '@/actions/automations';
import { useQueryAutomation } from '@/hooks/user-queries';
import { useEditAutomation, useKeywords, useListener, useTriggers } from '@/hooks/use-automations';
import { v4 } from 'uuid';
import { useMutationDataState } from '@/hooks/use-mutation-data';
import { Input } from '../ui/input';
import { PencilIcon } from 'lucide-react';
import Keywords from '../global/automations/trigger/keywords';
import { Button } from '../ui/button';
import { PlaneBlue, SmartAi, Warning } from '@/icons';
import PostButton from '../global/automations/post';
import { AUTOMATION_LISTENERS } from '@/constants/automation';
import { cn } from '@/lib/utils';
import { SubscriptionPlan } from '../global/subscription-plan';
import { Textarea } from '../ui/textarea';
import Loader from '../global/loader';
import TriggerButton from '../global/automations/trigger-button';


const AddAutomation = ({id,automationId}) => {
    const [automationState, setAutomationState] = useState(automationToggle);
    // const [toggleButton, setToggleButton] = useState(false)
           const [toggleButton, setToggleButton] = useState(() => {
    const saved = localStorage.getItem(`toggleButton-${automationId}`);
    return saved === 'true'; // نحولها من string إلى boolean
  });
    const { types, onSetTrigger, onSaveTrigger, isPending } = useTriggers(automationId)
    const { onValueChange, keyword, onKeyPress, deleteMutation } = useKeywords(automationId)
     const {
        onSetListener,
        listener: Listener,
        onFormSubmit,
        register,
        isPending:isPendingLi,
      } = useListener(automationId)
    const { edit, enableEdit, inputRef, isPending:isPendingAu } = useEditAutomation(automationId)
    const { latestVariable:latestVariableAu } = useMutationDataState(['update-automation'])
    const { latestVariable } = useMutationDataState(['add-keyword'])
    const { data ,  isLoading, isError } = useQueryAutomation(automationId)
    console.log(data)
        const toggleSwitch = (id) => {
            setAutomationState((prev) =>
                prev.map((task) =>
                    task.id === id ? { ...task, state: !task.state } : task
                )
            );
        };

    const [selectedPostLink, setSelectedPostLink] = useState(null);

    const router = useRouter();

    const navigateToAddPostLink = (divNumber) => {
        router.push(`/addPostLink?div=${divNumber}`);
    };

    // Check which div was selected and load the correct state
    // useEffect(() => {
    //     const storedCard3 = JSON.parse(localStorage.getItem("selectedCard3"));
    //     setSelectedPostLink(storedCard3 || null);
    // }, []);
      useEffect(() => {
    localStorage.setItem(`toggleButton-${automationId}`, toggleButton);
  }, [toggleButton]);


     if (isLoading && !latestVariableAu) return <p>Loading...</p>;
  if (isError)   return <p>Failed to load automation.</p>;

  // هون data.data مُضمونة إنها موجودة
  const name = data?.data?.name ?? '';
 const keywords = data?.data?.keywords ?? [];
   const listeners = data?.data?.listener;
    const renderListeners = () => {
    if (!listeners) {
      return <span>No prompt</span>;
    }
  }
//   const commentTrigger = data?.data?.trigger.find((t) => t.type === 'COMMENT')


console.log('listner',listeners)
    return (
        <div className={styles.addAutomation}>
            {/* <form action=""> */}
            <div className='w-full'>
                <div className={styles.headerSaveAutomation}>
                    <MainTitlePages title={'add product'} />
                    <button type='submit'>save</button>
                </div>

                <div className={styles.contentFormAddAutomation}>

                    <div className={styles.fieldsAutomationAdd}>
                        <div>
                            <h1>name of automation</h1>

                            <span className="flex gap-x-3 items-center min-w-0">
                                      {edit ? (
                                        // <Input

                                        //   className="bg-transparent h-auto outline-none text-base border-none p-0"
                                        // />
                                                                    <Input type="text" id='inputAutomationNameAdd' defaultValue={name} className={styles.inputAutomationNameAdd} ref={inputRef} placeholder={isPendingAu ? latestVariableAu.variables : 'Add a new name'} />
                                      ) : (
                                        <p className="text-[#9B9CA0] truncate text-lg pt-4 px-5" >
                                          {latestVariableAu?.variables
                                            ? latestVariableAu?.variables.name
                                            : name}
                                        </p>
                                      )}
                                      {edit ? (
                                        <></>
                                      ) : (
                                        <span
                                          className="cursor-pointer hover:opacity-75 pt-4 duration-100 transition flex-shrink-0 mr-4"
                                          onClick={enableEdit}
                                        >
                                          <PencilIcon size={14} />
                                        </span>
                                      )}
                                    </span>
                        </div>
                        <div className={styles.nameOfAutomationToggle}>
                            {automationState.map((item) => (
                                <div key={item.id} className={styles.nameOfAutomationEachToggle}>
                                    <p>{item.title}</p>
                                    <Button
                                      type="button"
                                        onClick={() => {toggleSwitch(item.id)
                                            if(item.state === false){
                                            onSetTrigger(item.type)
                                            }
                                        }

                                        }
                                        className={`${styles['toggle-btn']} ${item.state ? styles.active : ""}`}
                                    >
                                        <div className={`${styles['toggle-thumb']} ${item.state ? styles.active : ""}`}></div>
                                    </Button>
                                </div>
                            ))}
                        </div>
                        <button type='button' onClick={()=> setToggleButton(true)} id='addKeywordBtn' className={styles.addKeywordBtn}>add Trigger</button>
                    </div>

                    {toggleButton && <div className={styles['vertical-line-container']}>
                        <div className={styles['vertical-line-balls']}>
                            <span></span>
                        </div>
                        <div className={styles['vertical-line']}></div>
                        <div className={styles['vertical-line-balls-bottom']}>
                            <span></span>
                        </div>
                    </div>}

                      {toggleButton && <div className={styles.fieldsAutomationAdd}>
                        <div className={styles.headerKeywordsField}>
                            <h1>add keyword</h1>
                            <div className={styles.addKeywordsInput}>
                                <Input type="text" placeholder='add keyword' value={keyword} onChange={onValueChange} id='addKeywordField' className={styles.addKeywordField} />
                                <button type='button' id='addKeywordBtn' className={`${styles.addKeywordBtn} ${styles.addKeywordBtnSecondary}`} onClick={onKeyPress}>add</button>
                            </div>
                        </div>
                      <div className={styles.keywordsList}>
                            {data?.data?.keywords &&
          data?.data?.keywords.length > 0 ? (
                                <div className={styles.listKeywordsExist}>
                                    {
          data?.data?.keywords.map(
            (word) =>
              word.id !== latestVariable?.variables?.id && (
                                        <span key={word?.id}>{word?.word}</span>
                                    ))}
                                </div>
                            ) : (
                                <span>No Keywords</span>
                            )}
                             {/* {latestVariable && latestVariable?.status === 'pending' && (
          <div className="bg-background-red flex items-center gap-x-2 capitalize text-text-secondary py-1 px-4 rounded-full">
            {latestVariable?.variables?.keyword}
          </div>
        )} */}
                        </div>
                        <Button
                         type="button"
                        onClick={onSaveTrigger}
                        disabled={types?.length === 0}
                        id='addKeywordBtn' className={styles.addKeywordBtn}>add keyword</Button>
                    </div>}

                    <div className={styles['vertical-line-container']}>
                        <div className={styles['vertical-line-balls']}>
                            <span></span>
                        </div>
                        <div className={styles['vertical-line']}></div>
                        <div className={styles['vertical-line-balls-bottom']}>
                            <span></span>
                        </div>
                    </div>

                     <div className={styles.fieldsAutomationAdd}>
                    <form onSubmit={onFormSubmit}>
                        <div className={styles.headerKeywordsField}>
                            <h1>add listener</h1>

                              <div className="flex flex-col gap-y-2 ">
                          {AUTOMATION_LISTENERS.map((listener) =>
                            listener.type === 'SMARTAI' ? (
                              <SubscriptionPlan
                                key={listener.type}
                                type="PRO"
                              >
                                <div
                                  onClick={() => onSetListener(listener.type)}
                                  key={listener.id}
                                  className={cn(
                                    Listener === listener.type
                                      ? 'bg-gradient-to-br bg-[#534AE1]'
                                      : 'bg-background-80',
                                    'p-3 rounded-xl flex flex-col gap-y-2 cursor-pointer hover:opacity-80 transition duration-100'
                                  )}
                                >
                                  <div className="flex gap-x-2 items-center">
                                    {listener.icon}
                                    <p>{listener.label}</p>
                                  </div>
                                  <p>{listener.description}</p>
                                </div>
                              </SubscriptionPlan>
                            ) : (
                              <div
                                onClick={() => onSetListener(listener.type)}
                                key={listener.id}
                                className={cn(
                                  Listener === listener.type
                                    ? 'bg-gradient-to-br bg-[#534AE1] '
                                    : 'bg-background-80',
                                  'p-3 rounded-xl flex flex-col gap-y-2  cursor-pointer hover:opacity-80 transition duration-100'
                                )}
                              >
                                <div className="flex gap-x-2 items-center">
                                  {listener.icon}
                                  <p>{listener.label}</p>
                                </div>
                                <p>{listener.description}</p>
                              </div>
                            )
                          )}

                            <div className={styles.addKeywordsInput}>
                                <Input  type="text"
                                placeholder={
                                Listener === 'SMARTAI'
                                  ? 'Add a prompt that your smart ai can use...'
                                  : 'Add a message you want send to your customers'
                              } {...register('prompt')} id='addKeywordField'
                              className={styles.addKeywordField}  />

                                 {/* <button type='button' id='addKeywordBtn' className={`${styles.addKeywordBtn} ${styles.addKeywordBtnSecondary}`}>add</button> */}
                             </div>
                            <div className={styles.addKeywordsInput}>
                              <Input  type="text"
                                  {...register('reply')}
                              placeholder="Add a reply for comments (Optional)" id='addKeywordField'
                              className={styles.addKeywordField} />
                            </div>

                        </div>
                        </div>
                        <div className={styles.keywordsList}>

                              {listeners? (
                                <div className={styles.listAnswersExist}>
                                        <span>{listeners.prompt}</span>
                                </div>
                        ):(
                                <span>No prompt</span>
                            )}
                            </div>
                        <Button type='submit' id='addKeywordBtn' disabled={isPendingLi} className={styles.addKeywordBtn}>add listener</Button>
                     </form>
                    </div>
                     {/* <TriggerButton label="Then"> */}
                          {/* <div className="flex flex-col gap-y-2 ">
                            {AUTOMATION_LISTENERS.map((listener) =>
                              listener.type === 'SMARTAI' ? (
                                <SubscriptionPlan
                                  key={listener.type}
                                  type="PRO"
                                >
                                  <div
                                    onClick={() => onSetListener(listener.type)}
                                    key={listener.id}
                                    className={cn(
                                      Listener === listener.type
                                        ? 'bg-gradient-to-br from-[#3352CC] to-[#1C2D70]'
                                        : 'bg-background-80',
                                      'p-3 rounded-xl flex flex-col gap-y-2 cursor-pointer hover:opacity-80 transition duration-100'
                                    )}
                                  >
                                    <div className="flex gap-x-2 items-center">
                                      {listener.icon}
                                      <p>{listener.label}</p>
                                    </div>
                                    <p>{listener.description}</p>
                                  </div>
                                </SubscriptionPlan>
                              ) : (
                                <div
                                  onClick={() => onSetListener(listener.type)}
                                  key={listener.id}
                                  className={cn(
                                    Listener === listener.type
                                      ? 'bg-gradient-to-br from-[#3352CC] to-[#1C2D70]'
                                      : 'bg-background-80',
                                    'p-3 rounded-xl flex flex-col gap-y-2 cursor-pointer hover:opacity-80 transition duration-100'
                                  )}
                                >
                                  <div className="flex gap-x-2 items-center">
                                    {listener.icon}
                                    <p>{listener.label}</p>
                                  </div>
                                  <p>{listener.description}</p>
                                </div>
                              )
                            )}
                            <form
                              onSubmit={onFormSubmit}
                              className="flex flex-col gap-y-2"
                            >
                              <Textarea
                                placeholder={
                                  Listener === 'SMARTAI'
                                    ? 'Add a prompt that your smart ai can use...'
                                    : 'Add a message you want send to your customers'
                                }
                                {...register('prompt')}
                                className="bg-background-80 outline-none border-none ring-0 focus:ring-0"
                              />
                              <Input
                                {...register('reply')}
                                placeholder="Add a reply for comments (Optional)"
                                className="bg-background-80 outline-none border-none ring-0 focus:ring-0"
                              />
                              <Button className="bg-gradient-to-br w-full from-[#3352CC] font-medium text-white to-[#1C2D70]">
                                <Loader state={isPending}>Add listener</Loader>
                              </Button>
                            </form>
                          </div> */}
                        {/* </TriggerButton> */}

                     {/* <div className={styles['vertical-line-container']}>
                        <div className={styles['vertical-line-balls']}>
                            <span></span>
                        </div>
                        <div className={styles['vertical-line']}></div>
                        <div className={styles['vertical-line-balls-bottom']}>
                            <span></span>
                        </div>
                    </div>
                  <div className="flex flex-col gap-y-2 ">
                          {AUTOMATION_LISTENERS.map((listener) =>
                            listener.type === 'SMARTAI' ? (
                              <SubscriptionPlan
                                key={listener.type}
                                type="PRO"
                              >
                                <div
                                  onClick={() => onSetListener(listener.type)}
                                  key={listener.id}
                                  className={cn(
                                    Listener === listener.type
                                      ? 'bg-gradient-to-br from-[#3352CC] to-[#1C2D70]'
                                      : 'bg-background-80',
                                    'p-3 rounded-xl flex flex-col gap-y-2 cursor-pointer hover:opacity-80 transition duration-100'
                                  )}
                                >
                                  <div className="flex gap-x-2 items-center">
                                    {listener.icon}
                                    <p>{listener.label}</p>
                                  </div>
                                  <p>{listener.description}</p>
                                </div>
                              </SubscriptionPlan>
                            ) : (
                              <div
                                onClick={() => onSetListener(listener.type)}
                                key={listener.id}
                                className={cn(
                                  Listener === listener.type
                                    ? 'bg-gradient-to-br from-[#3352CC] to-[#1C2D70]'
                                    : 'bg-background-80',
                                  'p-3 rounded-xl flex flex-col gap-y-2 cursor-pointer hover:opacity-80 transition duration-100'
                                )}
                              >
                                <div className="flex gap-x-2 items-center">
                                  {listener.icon}
                                  <p>{listener.label}</p>
                                </div>
                                <p>{listener.description}</p>
                              </div>
                            )
                          )}
                          <form
                            onSubmit={onFormSubmit}
                            className="flex flex-col gap-y-2"
                          >
                            <Textarea
                              placeholder={
                                Listener === 'SMARTAI'
                                  ? 'Add a prompt that your smart ai can use...'
                                  : 'Add a message you want send to your customers'
                              }
                              {...register('prompt')}
                              className="bg-background-80 outline-none border-none ring-0 focus:ring-0"
                            />
                            <Input
                              {...register('reply')}
                              placeholder="Add a reply for comments (Optional)"
                              className="bg-background-80 outline-none border-none ring-0 focus:ring-0"
                            />
                            <Button className="bg-gradient-to-br w-full from-[#534AE1] font-medium text-white to-[#1C2D70]">
                              <Loader state={isPending}>Add listener</Loader>
                            </Button>
                          </form>
                        </div> */}
                    <div>

                    </div>

                    {/* <div className={styles.fieldsAutomationAdd}>
                        <div className={styles['product-post-automation']} onClick={() => navigateToAddPostLink(3)}>
                            {selectedPostLink ? (
                                <div className={styles.contentPostLinkAddCard}>
                                    <div className={styles.cardSelectedLinked} key={selectedPostLink.id}>
                                        <div className={styles.cardSelectedLinkedHeader}>
                                            <p>{selectedPostLink.desc}</p>
                                            <span>{selectedPostLink.createdAt}</span>
                                        </div>
                                        <div className={styles.middleCardSelectedLinked}>
                                            <img src={selectedPostLink.img} alt="" />
                                            <div className={styles.twoImgsMiddleCardSelectedLinked}>
                                                <img src={selectedPostLink.img1} alt="" />
                                                <img src={selectedPostLink.img2} alt="" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.addPostLinkEmpty}>
                                    <img src="/general/addPostLink.png" alt="addPostLink" />
                                    <p>add post link</p>
                                </div>
                            )}
                        </div>
                        <button type='button' id='addKeywordBtn' className={styles.addKeywordBtn}>add post link</button>
                    </div> */}

                </div>
                </div>
            {/* </form> */}
        </div>
    )
}

export default AddAutomation

const automationToggle = [
    {
        id: v4(),
        title: 'user comment in my post',
        state:  false,
        type: 'COMMENT',
    },
    {
        id: v4(),
        title: 'user send me a DM with a keyword',
        state: false,
        type: 'DM',
    }
]

const keywords = [
    'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey', 'item', 'hello', 'hey',
]

const answers = [
    'yes this is the perfect products', 'awesome', 'jfaksdfjadkf fakfjefj aifahgei hgdkafjgwoei ga gaef ag fajkdfjawef fkadfjaweif a'
]